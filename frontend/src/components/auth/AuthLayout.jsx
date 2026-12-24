import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "../BrandLogo";
import { LoginGallery, RegisterArtwork } from "./Artwork";

export function AuthLayout({ children, register = false, recovery = false }) {
  const header = (
    <header className="flex items-center justify-between w-full max-w-4xl mx-auto">
      <BrandLogo />
      <Link
        to={recovery ? "/login" : "/"}
        className="inline-flex items-center gap-1 text-label-md text-on-surface-variant hover:underline"
      >
        <ArrowLeft size={14} />
        Back to {recovery ? "login" : "home"}
      </Link>
    </header>
  );
  const meta = (
    <footer className="flex items-center justify-between w-full max-w-4xl mx-auto font-mono text-mono-sm text-on-surface-variant">
      <span>AdGenie 2.0</span>
      <span>
        {recovery
          ? "Password Recovery"
          : register
            ? "Workspace Setup"
            : "Studio Auth"}
      </span>
    </footer>
  );
  if (recovery)
    return (
      <div className="min-h-dvh flex flex-col justify-between gap-6 px-4 py-6">
        {header}
        <main className="w-full max-w-md mx-auto bg-white border border-outline-variant rounded-md p-6 sm:p-8 flex flex-col gap-4">
          {children}
        </main>
        {meta}
      </div>
    );
  return (
    <div className="account min-h-dvh grid grid-cols-1 lg:grid-cols-12">
      <main className="lg:col-span-5 flex flex-col justify-between px-4 sm:px-8 py-6 bg-white lg:border-r border-outline-variant">
        {header}
        <div
          className={
            "w-full max-w-form mx-auto flex flex-col " +
            (register ? "py-8 gap-4" : "py-12 gap-6")
          }
        >
          {children}
        </div>
        {meta}
      </main>
      {register ? <RegisterArtwork /> : <LoginGallery />}
    </div>
  );
}
export function AuthTitle({ children, description, recovery }) {
  return (
    <div>
      <h1
        className={
          "font-display " +
          (recovery
            ? "text-headline-lg"
            : "text-display-md-mobile lg:text-display-md")
        }
      >
        {children}
      </h1>
      <p className="mt-1 text-body-md text-on-surface-variant">{description}</p>
    </div>
  );
}
