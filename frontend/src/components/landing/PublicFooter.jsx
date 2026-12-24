import { useState } from "react";
import { Link } from "react-router-dom";

export function PublicFooter({ onChange }) {
  const [pending, setPending] = useState("");
  return (
    <footer className="border-t border-outline-variant bg-surface">
      <div className="max-w-page mx-auto px-gutter-md md:px-gutter-xl py-section">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-section border-b border-outline-variant">
          <div className="md:col-span-5">
            <p className="font-body text-body-md text-on-surface-variant max-w-sm">
              AdGenie is an AI-powered advertising creation, campaign
              management, and brand intelligence platform built for modern
              creative teams.
            </p>
          </div>
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-gutter-lg font-body text-body-sm">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                Product
              </span>
              <a
                href="#transformation"
                className="text-on-surface hover:text-secondary"
              >
                Transformation
              </a>
              <a
                href="#showcase"
                className="text-on-surface hover:text-secondary"
              >
                Showcase
              </a>
              <a
                href="#how-it-works"
                className="text-on-surface hover:text-secondary"
              >
                How it Works
              </a>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                Features
              </span>
              <a
                href="#features"
                className="text-on-surface hover:text-secondary"
                onClick={() => onChange(0)}
              >
                Creative Studio
              </a>
              <a
                href="#features"
                className="text-on-surface hover:text-secondary"
                onClick={() => onChange(3)}
              >
                Video Studio
              </a>
              <a
                href="#features"
                className="text-on-surface hover:text-secondary"
                onClick={() => onChange(4)}
              >
                AI Ad Critic
              </a>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                Account
              </span>
              <Link
                to="/login"
                className="text-on-surface hover:text-secondary"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="text-on-surface hover:text-secondary"
              >
                Create Account
              </Link>
              <button
                type="button"
                className="text-left hover:underline"
                onClick={() => setPending("Help & Support")}
              >
                Help &amp; Support
              </button>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-start sm:items-end justify-between gap-gutter-md">
          <span className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface leading-none tracking-tight">
            AdGenie
          </span>
          <div className="flex flex-wrap items-center gap-gutter-lg font-mono text-mono-sm text-on-surface-variant">
            <button
              type="button"
              className="text-left hover:underline"
              onClick={() => setPending("Privacy Policy")}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              className="text-left hover:underline"
              onClick={() => setPending("Terms of Service")}
            >
              Terms of Service
            </button>
            <span>© 2026 AdGenie</span>
          </div>
        </div>
      </div>
      {pending && (
        <p role="status" className="text-center text-body-sm pb-4">
          {pending} is currently unavailable.
        </p>
      )}
    </footer>
  );
}
