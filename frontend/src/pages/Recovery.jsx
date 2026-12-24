import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { MailCheck } from "lucide-react";
import { authAPI } from "../api/client";
import { AuthLayout, AuthTitle } from "../components/auth/AuthLayout";
import { AuthForm } from "../components/auth/AuthForm";
export function Recovery({ reset = false }) {
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();
  const token = new URLSearchParams(useLocation().hash.slice(1)).get("token");
  async function submit({ email, password }) {
    if (reset) {
      await authAPI.resetPassword(token, password);
      navigate("/login", { replace: true, state: { reset: true } });
    } else {
      await authAPI.forgotPassword(email.trim());
      setSent(true);
    }
  }
  if (sent)
    return (
      <AuthLayout recovery>
        <MailCheck className="text-primary" />
        <AuthTitle
          recovery
          description="If an account matches your email, look for a reset link in your inbox or spam folder. If it doesn’t arrive, try requesting another link."
        >
          Check your <em>email.</em>
        </AuthTitle>
        <button
          type="button"
          className="text-primary underline text-label-lg"
          onClick={() => setSent(false)}
        >
          Request another link
        </button>
      </AuthLayout>
    );
  const valid = !reset || /^[\w-]{43}$/.test(token || "");
  return (
    <AuthLayout recovery>
      {reset ? (
        <AuthTitle
          recovery
          description={
            valid
              ? "Choose a password of 6–100 characters."
              : "This reset link is invalid."
          }
        >
          Set a new <em>password.</em>
        </AuthTitle>
      ) : (
        <AuthTitle
          recovery
          description="Enter the email address associated with your AdGenie workspace."
        >
          Reset your <em>password.</em>
        </AuthTitle>
      )}
      {valid && (
        <AuthForm
          mode={reset ? "reset" : "request"}
          submit={submit}
          label={reset ? "Update Password" : "Send Reset Link"}
        />
      )}
      {reset && (
        <Link
          to="/forgot-password"
          className="text-primary underline text-label-lg"
        >
          Request a new link
        </Link>
      )}
    </AuthLayout>
  );
}
