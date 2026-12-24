import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

const inputStyle =
  "w-full rounded-control border border-outline-variant bg-surface px-4 py-2 text-body-md placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary";
function Field({ label, name, type, placeholder, ...props }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-label-md">{label}</span>
      <input
        className={inputStyle}
        name={name}
        type={type}
        autoComplete={name}
        placeholder={placeholder}
        required
        {...props}
      />
    </label>
  );
}
function Password({ login, confirm }) {
  const [visible, toggle] = useState(false);
  const [length, count] = useState(0);
  const name = confirm ? "confirmation" : "password";
  const Icon = visible ? EyeOff : Eye;
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between text-label-md">
        <label htmlFor={name}>
          {confirm ? "Confirm password" : "Password"}
        </label>
        {login && (
          <Link
            className="text-secondary hover:underline"
            to="/forgot-password"
          >
            Forgot password?
          </Link>
        )}
      </div>
      <div className="relative flex items-center">
        <input
          required
          name={name}
          id={name}
          type={visible ? "text" : "password"}
          autoComplete={login ? "current-password" : "new-password"}
          onChange={(e) => count(Array.from(e.target.value).length)}
          className={inputStyle + " pr-10"}
          placeholder={
            login
              ? "Enter your password"
              : confirm
                ? "Repeat password"
                : "At least 6 characters"
          }
        />
        <button
          className="absolute right-2 p-1 text-on-surface-variant"
          type="button"
          aria-label={
            (visible ? "Hide " : "Show ") +
            (confirm ? "confirmation" : "password")
          }
          onClick={() => toggle(!visible)}
        >
          <Icon size={16} />
        </button>
      </div>
      {!confirm && !login && (
        <div className="flex items-center gap-1 pt-1">
          <div className="flex-1 h-1 rounded-full bg-surface-container overflow-hidden">
            <div
              className={
                "h-full " +
                (length >= 6 && length <= 100 ? "bg-success" : "bg-warning")
              }
              style={{ width: Math.min((length / 6) * 100, 100) + "%" }}
            />
          </div>
          <span className="font-mono text-mono-sm text-on-surface-variant">
            6–100 chars
          </span>
        </div>
      )}
    </div>
  );
}

export function AuthForm({ mode, submit, label }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const login = mode === "login",
    register = mode === "register",
    creating = register || mode === "reset";
  async function handle(event) {
    event.preventDefault();
    if (busy) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (register && !data.name.trim()) return setError("Enter your full name.");
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
      return setError("Enter a valid email address.");
    if (creating) {
      const length = Array.from(data.password).length;
      if (length < 6 || length > 100)
        return setError("Use 6–100 characters for your password.");
      if (data.password !== data.confirmation)
        return setError("Passwords do not match.");
    }
    setBusy(true);
    setError("");
    try {
      await submit(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={handle} aria-busy={busy} className="flex flex-col gap-4">
      {error && (
        <p
          role="alert"
          className="rounded-control p-2 text-body-sm border border-error bg-error-container text-on-error-container"
        >
          {error}
        </p>
      )}
      {register && (
        <Field
          label="Full name"
          name="name"
          type="text"
          maxLength={100}
          placeholder="Your full name"
        />
      )}
      {mode !== "reset" && (
        <Field
          label="Email address"
          name="email"
          type="email"
          maxLength={255}
          placeholder="Enter your email"
        />
      )}
      {(login || creating) && <Password login={login} />}
      {creating && <Password confirm />}
      {register && (
        <label className="flex items-center gap-2 text-body-sm text-on-surface-variant">
          <input
            required
            type="checkbox"
            className="size-4 shrink-0 accent-primary"
          />
          I agree to the Terms of Service and Privacy Policy.
        </label>
      )}
      <button
        className={
          "w-full rounded-control py-2.5 text-label-lg bg-primary text-on-primary hover:bg-on-primary-container " +
          (login ? "mt-1" : "")
        }
        type="submit"
        disabled={busy}
      >
        {busy ? "Please wait…" : label}
      </button>
    </form>
  );
}
export function SwitchAccount({ register }) {
  return (
    <p className="text-center text-body-sm text-on-surface-variant">
      {register ? "Already have an account?" : "New to AdGenie?"}{" "}
      <Link
        className="ml-1 text-primary font-medium underline underline-offset-4"
        to={register ? "/login" : "/register"}
      >
        {register ? "Sign In" : "Create account"}
      </Link>
    </p>
  );
}
