import { artwork } from "../../data/artwork";
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import { campaigns } from "../../data/landingContent";
const filters = {
  all: "All",
  product: "Product Ads",
  social: "Social Media",
  video: "Videos",
  banner: "Banners",
};
function ShowcaseModal({ item, dismiss }) {
  const dialog = useRef(null);
  useEffect(() => {
    dialog.current.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby="modal-title"
      onClose={dismiss}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
      className="m-auto rounded-md shadow-overlay backdrop:bg-on-surface/50"
    >
      <div className="bg-surface-container-lowest border border-outline-variant rounded-md max-w-2xl w-full overflow-hidden">
        <div className="px-gutter-md py-gutter-sm border-b border-outline-variant flex items-center justify-between">
          <div>
            <h3
              id="modal-title"
              className="font-title text-title-md text-on-surface"
            >
              {item.title}
            </h3>
            <p
              id="modal-meta"
              className="font-mono text-mono-sm text-on-surface-variant"
            >
              {item.format}
            </p>
          </div>
          <button
            onClick={() => dialog.current.close()}
            type="button"
            aria-label="Close preview"
            className="p-1.5 rounded-control hover:bg-surface-container-low text-on-surface"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-gutter-lg bg-surface-container-low flex items-center justify-center">
          <img
            id="modal-img"
            src={artwork[item.img]}
            alt={item.title}
            className="max-h-[420px] w-auto rounded-sm border border-outline-variant object-contain"
          />
        </div>
        <div className="px-gutter-md py-gutter-sm border-t border-outline-variant flex items-center justify-between">
          <span
            id="modal-industry"
            className="font-body text-body-sm text-on-surface-variant"
          >
            {item.industry}
          </span>
          <Link
            to="/register"
            className="px-gutter-md py-1.5 rounded-control bg-primary text-on-primary font-label text-label-md hover:bg-on-primary-container"
          >
            Customize in Studio
          </Link>
        </div>
      </div>
    </dialog>
  );
}
export function CreativeShowcase() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  return (
    <section id="showcase" className="border-b border-outline-variant">
      <div className="max-w-page mx-auto px-gutter-md md:px-gutter-xl py-section-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-mono text-mono-sm text-secondary uppercase tracking-wider">
              Creative Showcase
            </span>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface mt-gutter-xs">
              Made to <em className="italic">stand out.</em>
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-gutter-xs"
            role="group"
            aria-label="Showcase categories"
          >
            {Object.entries(filters).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={key === filter}
                onClick={() => setFilter(key)}
                className="choice bg-white px-4 py-1.5 rounded-sm font-label text-label-md"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
          {campaigns
            .filter(
              (item) =>
                filter === "all" || item.category.split(" ").includes(filter),
            )
            .map((item) => (
              <button
                key={item.title}
                type="button"
                aria-haspopup="dialog"
                onClick={() => setSelected(item)}
                className={
                  item.span +
                  " group text-left bg-white border border-outline-variant rounded-md overflow-hidden"
                }
              >
                <span className={item.ratio + " block overflow-hidden"}>
                  <img
                    loading="lazy"
                    src={artwork[item.img]}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter"
                  />
                </span>
                <span className="p-4 border-t border-outline-variant flex items-center justify-between">
                  <span>
                    <span className="block font-title text-title-md">
                      {item.title}
                    </span>
                    <span className="block text-body-sm text-on-surface-variant">
                      {item.caption}
                    </span>
                  </span>
                  <span className="font-mono text-mono-sm text-on-surface-variant">
                    {item.size}
                  </span>
                </span>
              </button>
            ))}
          {selected && (
            <ShowcaseModal item={selected} dismiss={() => setSelected(null)} />
          )}
        </div>
      </div>
    </section>
  );
}
