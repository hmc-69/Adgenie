import { useLayoutEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context";
import { Navbar } from "./components/Navbar";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Recovery } from "./pages/Recovery";
import { Dashboard } from "./pages/Dashboard";
import { CampaignNew } from "./pages/CampaignNew";
import { CampaignEdit } from "./pages/CampaignEdit";
import { CampaignDetails } from "./pages/CampaignDetails";
import { LandingPage } from "./pages/LandingPage";
import "./App.css";
import "./brand.css";
import "./styles/studio.css";

function PublicLayout() {
  const { isAuthenticated, loading } = useAuth();
  const { state, pathname, hash } = useLocation();
  useLayoutEffect(() => {
    if (loading) return;
    if (pathname === "/" && hash && hash !== "#top")
      document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, loading]);
  if (loading)
    return (
      <div className="auth-loading-screen">
        <div className="auth-spinner" />
      </div>
    );
  if (isAuthenticated) {
    const from = pathname === "/login" && state?.from;
    const valid = /^\/(dashboard|campaigns\/(new|\d+(\/edit)?))\/?$/.test(
      from?.pathname,
    );
    return (
      <Navigate
        replace
        to={
          valid
            ? { pathname: from.pathname, search: from.search, hash: from.hash }
            : "/dashboard"
        }
      />
    );
  }
  return (
    <div className="studio" key={pathname}>
      <Outlet />
    </div>
  );
}

function Workspace() {
  return (
    <ProtectedRoute>
      <div className="app-layout">
        <Navbar />
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </ProtectedRoute>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<Recovery />} />
            <Route path="/reset-password" element={<Recovery reset />} />
          </Route>
          <Route element={<Workspace />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/campaigns/new" element={<CampaignNew />} />
            <Route path="/campaigns/:id/edit" element={<CampaignEdit />} />
            <Route path="/campaigns/:id" element={<CampaignDetails />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
