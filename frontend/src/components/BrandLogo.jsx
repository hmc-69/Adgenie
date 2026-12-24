import { Link } from "react-router-dom";
export function BrandLogo({ home = false }) {
  return (
    <Link
      to={home ? "/#top" : "/"}
      onClick={home ? () => window.scrollTo({ top: 0 }) : undefined}
      className="flex items-center gap-gutter-sm text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm shrink-0"
    >
      <svg
        width={home ? 24 : 22}
        height={home ? 24 : 22}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="text-primary"
      >
        <rect
          x="2.5"
          y="2.5"
          width="19"
          height="19"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.5"
        ></rect>
        <path
          d="M7 17L12 6.5L17 17"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M9.2 13.5H14.8"
          stroke="#AA351D"
          strokeWidth="1.5"
          strokeLinecap="round"
        ></path>
      </svg>
      <span className="font-display text-headline-sm text-on-surface tracking-tight">
        AdGenie
      </span>
    </Link>
  );
}
