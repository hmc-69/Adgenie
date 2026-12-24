import { useNavigate } from "react-router-dom";
import { useAuth } from "../context";
import { AuthLayout, AuthTitle } from "../components/auth/AuthLayout";
import { AuthForm, SwitchAccount } from "../components/auth/AuthForm";
export function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  async function create({ name, email, password }) {
    await register(name.trim(), email.trim(), password);
    navigate("/login", { replace: true, state: { registered: true } });
  }
  return (
    <AuthLayout register>
      <AuthTitle description="Create your account and bring your first campaign to life.">
        Let's create <em>something.</em>
      </AuthTitle>
      <AuthForm mode="register" label="Create Account" submit={create} />
      <SwitchAccount register />
    </AuthLayout>
  );
}
