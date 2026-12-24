# AdGenie 2.0 · Foundation and public experience

## Architecture and scope

The initial working tree contained the untracked Stitch export. It remains untouched. The starting installation used React 19.3, Vite 8.3, React Router 7, JSX, npm, Axios, Context and global CSS. The API uses FastAPI, Pydantic, SQLAlchemy, MySQL via PyMySQL, PyJWT and pwdlib Argon2. There was no recovery endpoint. The legacy dashboard, campaigns, provider integrations, audience and performance code remain in place.

The design sources are under `design-references/stitch_adgenie_creative_studio_workspace/`. The design system markdown, landing, login, register, password recovery and overview dashboard exports informed the implementation. The dashboard remains a reference for the next phase.

- `src/App.jsx` separates public routes from the protected workspace. Only the workspace mounts the existing Navbar. Both wait for AuthProvider initialization.
- `src/styles/tokens.css` contains the exported palette, type scale, spacing, radii, container widths, breakpoints, durations and overlay shadow. `studio.css` loads local fonts and nests Tailwind utilities under .studio without Preflight. Legacy index, App and brand CSS still load. The unused remote Inter request was removed.
- `components/BrandLogo.jsx`, `components/auth/` and `components/landing/` contain shared branding, form fields, password requirements, gallery, layout, navigation, hero, stages, showcase, native dialog, feature panels and footer. Workflow and final CTA stay in LandingPage. Recovery shares one page between request, accepted and reset states.
- `src/data/` and `src/assets/shared/` centralize illustrative content and six original PNGs. The gallery and registration photos repeat landing assets. No dashboard-only media or remote preview URLs are needed. Public demos use local state and never call generation services.
- Installed Tailwind and its Vite plugin 4.3.5, Lucide React 1.96, Fontsource Instrument Serif 5.3.1 and variable Geist and Geist Mono 5.3.x. Compatible npm advisory updates resolved the lockfile to Vite 8.4.6, Axios 1.23.0 and React Router DOM 7.18.8. No new backend runtime dependencies.

## Windows PowerShell

Use the existing MySQL database and an account with permission to create the new table. For a new installation, provision an empty MySQL database first. These commands preserve an existing backend/.env. On first setup, edit the copied DATABASE_URL for your MySQL account and set the required JWT_SECRET_KEY privately before startup. The example includes a generator command. Never replace a configured secret as part of this upgrade.

```powershell
Set-Location D:\projects\AdGenie2.0
if (!(Test-Path .\.venv\Scripts\python.exe)) { py -3.14 -m venv .venv }
.\.venv\Scripts\python.exe -m pip install -r .\backend\requirements.txt
if (!(Test-Path .\backend\.env)) { Copy-Item .\backend\.env.example .\backend\.env }
Set-Location backend
..\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

In another terminal, run the frontend at http://localhost:5173.

```powershell
Set-Location D:\projects\AdGenie2.0\frontend
npm.cmd ci
npm.cmd run dev -- --port 5173 --strictPort
```

The existing Axios base URL is http://127.0.0.1:8000 and CORS allows localhost and 127.0.0.1 on port 5173. Production needs appropriate API origin, CORS, HTTPS and SPA history fallback configuration.

## Auth and migration

Registration posts name, email and password to /api/auth/register, then redirects to login. The name is trimmed, passwords use the existing 6–100 character policy, and confirmation and agreement remain client-side. The API has no consent field. Login posts email and password to /api/auth/login. The existing localStorage bearer token and /api/auth/me restore the profile. Malformed responses clear partial sign-ins. A valid protected destination takes priority over /dashboard. Logout clears client state. Unauthorized responses outside login trigger the existing session reset.

Startup uses the existing Base.metadata.create_all to add password_resets. The primary key references users.id with cascading deletion. A nullable unique SHA-256 digest, UTC expiration and session_version are stored. No changes to existing user rows are required for migration. No manual SQL is needed. Retain consumed rows because their version invalidates older JWTs. Tokens predating this change use version zero. Test deployment on a backup before applying to a shared database.

## Optional recovery

With SMTP disabled, the API still starts and request submission returns a clear 503. For free local development, run a private SMTP capture service such as Mailpit bound to loopback. Example settings for backend/.env follow. Restart the backend after changes.

```dotenv
RESET_FRONTEND_URL=http://localhost:5173
RESET_TOKEN_MINUTES=30
SMTP_HOST=127.0.0.1
SMTP_PORT=1025
SMTP_SECURITY=local
SMTP_FROM=studio@example.org
SMTP_USERNAME=
SMTP_PASSWORD=
```

Use an HTTPS frontend origin outside loopback, a verified sender, and starttls (usually 587) or ssl (usually 465) with your provider. Credentials are optional as a pair. Local mode permits only loopback without credentials. Expiry accepts 1–1440 minutes.

1. POST /api/auth/forgot-password receives email. Each API process allows 15 requests per client IP and 3 per normalized email in 15 minutes. The SMTP connection is checked before returning generic HTTP 202. Account lookup and sending happen in a background task. The page acknowledges the request without confirming delivery. Send failures after acceptance log only a generic operational error.
2. Open the newest email's /reset-password#token=… link. A random 32-byte token travels in the URL fragment and the reset POST body. Keep mail capture private. Never enable request-body or SMTP debug logging for this flow.
3. POST /api/auth/reset-password receives token and password. It allows 30 attempts per client IP per 15 minutes. The API locks the account and checks the current digest and expiry, writes an Argon2 hash, clears the link, increments the session version and commits. Sign in with the new password. Invalid, expired and consumed links receive a generic error.

The limiter is in memory and resets on restart. For multiple workers use shared throttling and configure trusted proxy addresses. Background mail delivery has no durable retry queue. External SMTP and live MySQL locking have not been tested.

## Verification

```powershell
Set-Location D:\projects\AdGenie2.0\frontend
npm.cmd run lint
npm.cmd test
npm.cmd run build
Set-Location ..\backend
..\.venv\Scripts\python.exe -m pytest -q
```

The existing environment includes pytest. For a fresh test environment install it with `..\.venv\Scripts\python.exe -m pip install pytest` from backend.

| Check | Result |
| --- | --- |
| Baseline | 23 frontend and 140 backend tests passed |
| Final | ESLint and production build passed. 25 frontend and 145 backend tests passed, plus 36 backend subtests. Three third-party deprecation warnings |
| Dependency review | npm reported zero advisories after compatible fixes |
| Chrome | Production bundle loaded at 1920×1080, 1440×900, 1366×768, 1024×768, 768×1024, 390×844, 360×800 and the 1280×1024 reference viewport. No horizontal overflow, image decode failures or console errors in the final public screen sweep |
| Live flow | Browser automation forwarded API traffic to local Uvicorn with a disposable SQLite database. Registration, mismatched passwords, profile, protected redirect, refresh, campaign creation route, API creation, list, detail, edit form, logout, SMTP unavailable, loopback mail capture, reset, reuse rejection and new login worked |
| Backend coverage | Duplicate and invalid registration, invalid credentials, expired JWT, redaction, invalid/expired/replaced/reused links, prior session revocation, throttling and delivery unavailability |

### Visual review and manual checks

| Screen | Desktop | Phone |
| --- | --- | --- |
| Landing | [1280](phase-01/home-1280.png) | [360](phase-01/home-360.png) |
| Login | [1280](phase-01/login-1280.png) | [360](phase-01/login-360.png) |
| Register | [1280](phase-01/register-1280.png) | [360](phase-01/register-360.png) |
| Recovery | [1280](phase-01/forgot-password-1280.png) | [360](phase-01/forgot-password-360.png) |

The landing capture measured 4787px tall against 4791px in Stitch. Chrome comparisons checked typography, image cropping, borders, alignment, form widths and button sizing. The 384px desktop form column and offset registration artwork follow the export. Prototype switches, sample credentials and simulated outcomes were removed. The recovery card is consequently shorter. Like the reference, the editor's 4:5 preset uses a 3:4 visual frame. This illustrative demo does not export files.

- Check menu anchors, Escape, all three previews, five stages, category counts, modal focus restoration, all six features, headline and size controls, footer links and CTAs.
- Test password visibility, checkbox, duplicate registration, login failure, a protected refresh, logout, expired sessions, and the new and edit campaign forms.
- Capture a recovery email privately. Check invalid, superseded, expired and reused links and the new password. Verify actual SMTP delivery and MySQL with deployment settings before rollout.
- Supply approved legal text, policy destinations and support contact. Footer actions report their unavailability. Decide whether consent must be stored before public registration.
