import { Link, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { BrandLogo } from "../BrandLogo";
export function PublicNavbar() {
  const [open, setOpen] = useState(false);
  const { hash } = useLocation();
  const trigger = useRef(null),
    header = useRef(null);
  useEffect(() => {
    if (!open) return;
    function escape(e) {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current.focus();
      }
    }
    function outside(e) {
      if (!header.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  return (
    <header
      ref={header}
      onClick={(event) => {
        if (event.target.closest("a")) setOpen(false);
      }}
      className="sticky top-0 z-40 bg-surface border-b border-outline-variant"
    >
      <div className="max-w-page mx-auto px-gutter-md lg:px-gutter-xl h-16 flex items-center justify-between gap-gutter-lg">
        <BrandLogo home />
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-gutter-xl"
        >
          <a
            href="#transformation"
            aria-current={hash === "#transformation" ? "location" : undefined}
            className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            Product
          </a>
          <a
            href="#how-it-works"
            aria-current={hash === "#how-it-works" ? "location" : undefined}
            className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            How it Works
          </a>
          <a
            href="#features"
            aria-current={hash === "#features" ? "location" : undefined}
            className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            Features
          </a>
          <a
            href="#showcase"
            aria-current={hash === "#showcase" ? "location" : undefined}
            className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            Showcase
          </a>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <Link
            to="/login"
            className="hidden sm:inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-control text-on-surface font-label text-label-lg hover:bg-surface-container-low transition-colors duration-state-change"
          >
            Sign In
          </Link>

          <Link
            to="/register"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-control bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change"
          >
            <span className="text-label-lg font-label">Get Started</span>
          </Link>
          <button
            id="mobile-nav-open"
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            ref={trigger}
            aria-controls="mobile-nav-drawer"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 rounded-control border border-outline-variant text-on-surface hover:bg-surface-container-low"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        hidden={!open}
        className="lg:hidden border-t border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-md"
      >
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col gap-gutter-sm"
        >
          <a
            href="#transformation"
            aria-current={hash === "#transformation" ? "location" : undefined}
            className="mobile-nav-link py-gutter-sm font-label text-label-lg text-on-surface border-b border-outline-variant"
          >
            Product
          </a>
          <a
            href="#how-it-works"
            aria-current={hash === "#how-it-works" ? "location" : undefined}
            className="mobile-nav-link py-gutter-sm font-label text-label-lg text-on-surface border-b border-outline-variant"
          >
            How it Works
          </a>
          <a
            href="#features"
            aria-current={hash === "#features" ? "location" : undefined}
            className="mobile-nav-link py-gutter-sm font-label text-label-lg text-on-surface border-b border-outline-variant"
          >
            Features
          </a>
          <a
            href="#showcase"
            aria-current={hash === "#showcase" ? "location" : undefined}
            className="mobile-nav-link py-gutter-sm font-label text-label-lg text-on-surface border-b border-outline-variant"
          >
            Showcase
          </a>
          <div className="pt-gutter-sm flex items-center gap-gutter-sm">
            <Link
              to="/login"
              className="flex-1 text-center py-gutter-sm rounded-control border border-outline-variant font-label text-label-lg text-on-surface"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="flex-1 text-center py-gutter-sm rounded-control bg-primary font-label text-label-lg text-on-primary"
            >
              Get Started
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
