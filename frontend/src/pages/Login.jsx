import { useLocation } from "react-router-dom";
import { useAuth } from "../context";
import { AuthLayout, AuthTitle } from "../components/auth/AuthLayout";
import { AuthForm, SwitchAccount } from "../components/auth/AuthForm";
export function Login() {
  const { login } = useAuth();
  const { state } = useLocation();
  return (
    <AuthLayout>
      <AuthTitle description="Pick up where your creativity left off.">
        Welcome <em>back.</em>
      </AuthTitle>
      {(state?.registered || state?.reset) && (
        <p
          role="status"
          className="bg-success-container text-on-success-container p-2 text-body-sm"
        >
          {state.registered ? "Account created." : "Password updated."} You can
          now sign in.
        </p>
      )}
      <AuthForm
        mode="login"
        label="Sign In"
        submit={({ email, password }) => login(email.trim(), password)}
      />
      <SwitchAccount />
    </AuthLayout>
  );
}
