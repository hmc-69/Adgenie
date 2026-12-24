import { artwork } from "../../data/artwork";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
const slides = [
  ["runner", "Run Beyond Limits", "StrideX · Sports Footwear · Portrait 4:5"],
  ["coffee", "The Morning Ritual", "BeanAura · Specialty Coffee · Square 1:1"],
  ["serum", "Naturally You", "Aether · Contemporary Skincare · Story 9:16"],
];
export function LoginGallery() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [image, title, caption] = slides[index];
  const Control = paused ? Play : Pause;
  function move(step) {
    setIndex((i) => (i + step + slides.length) % slides.length);
  }
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = matchMedia("(min-width: 1024px)");
    function stopForMotion(e) {
      if (e.matches) setPaused(true);
    }
    reduced.addEventListener("change", stopForMotion);
    const timer = paused
      ? null
      : setInterval(() => {
          if (desktop.matches && !document.hidden) move(1);
        }, 5000);
    return () => {
      clearInterval(timer);
      reduced.removeEventListener("change", stopForMotion);
    };
  }, [paused]);
  return (
    <aside className="lg:col-span-7 bg-surface p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
      <div className="flex items-center justify-between">
        <span className="font-mono text-mono-sm text-on-surface-variant uppercase tracking-wider">
          Featured Campaign Artwork
        </span>
        <div className="flex items-center gap-gutter-xs">
          <button
            onClick={() => move(-1)}
            type="button"
            aria-label="Previous campaign"
            className="p-1.5 rounded-control border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            id="gal-pause"
            type="button"
            aria-label={paused ? "Resume gallery" : "Pause gallery"}
            onClick={() => setPaused(!paused)}
            className="p-1.5 rounded-control border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low"
          >
            <Control className="w-4 h-4" />
          </button>
          <button
            onClick={() => move(1)}
            type="button"
            aria-label="Next campaign"
            className="p-1.5 rounded-control border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-lg bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden">
          <div className="aspect-[4/3] bg-surface-container-low overflow-hidden border-b border-outline-variant">
            <img
              loading="lazy"
              id="gal-img"
              key={index}
              src={artwork[image]}
              alt={title}
              className="w-full h-full object-cover enter duration-surface-enter"
            />
          </div>
          <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
            <div>
              <h2
                id="gal-title"
                className="font-display text-headline-lg text-on-surface"
              >
                {title}
              </h2>
              <p
                id="gal-cat"
                className="font-body text-body-sm text-on-surface-variant"
              >
                {caption}
              </p>
            </div>
            <span
              id="gal-index"
              className="font-mono text-mono-sm text-on-surface-variant tabular-nums"
            >
              0{index + 1} / 03
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-outline-variant pt-gutter-md">
        <div className="flex items-center gap-gutter-xs" id="gal-dots">
          {slides.map(([key], i) => (
            <span
              key={key}
              className={
                i === index
                  ? "w-6 h-1 rounded-full bg-primary"
                  : "w-2 h-1 rounded-full bg-outline-variant"
              }
            />
          ))}
        </div>
        <span className="font-body text-body-sm text-on-surface-variant">
          Fictional campaign preview
        </span>
      </div>
    </aside>
  );
}
export function RegisterArtwork() {
  return (
    <aside className="lg:col-span-7 bg-surface p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
      <span className="font-mono text-mono-sm text-on-surface-variant uppercase tracking-wider">
        Studio Preview
      </span>

      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-xl grid grid-cols-12 gap-gutter-md items-center">
          <div className="col-span-7 bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden">
            <img
              loading="lazy"
              src={artwork.tailoring}
              alt="Editorial fashion campaign"
              className="w-full aspect-[3/4] object-cover border-b border-outline-variant"
            />
            <div className="p-gutter-md">
              <p className="font-display text-headline-sm text-on-surface">
                Autumn Tailoring
              </p>
              <p className="font-mono text-mono-sm text-on-surface-variant">
                Fashion · 3:4 Editorial Plate
              </p>
            </div>
          </div>
          <div className="col-span-5 flex flex-col gap-gutter-md">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden">
              <img
                loading="lazy"
                src={artwork.botanical}
                alt="Craft botanical beverage campaign"
                className="w-full aspect-square object-cover border-b border-outline-variant"
              />
              <div className="p-gutter-sm">
                <p className="font-title text-title-md text-on-surface">
                  Botanical Reserve
                </p>
                <p className="font-mono text-mono-sm text-on-surface-variant">
                  1:1 Product Ad
                </p>
              </div>
            </div>
            <div className="bg-primary text-on-primary rounded-md p-gutter-md">
              <span className="font-mono text-mono-sm text-primary-container">
                BRAND KIT READY
              </span>
              <p className="font-display text-title-lg text-on-primary mt-1">
                Consistent typography &amp; tone from day one.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-outline-variant pt-gutter-md font-body text-body-sm text-on-surface-variant">
        <span>Fictional campaign examples</span>
        <span className="font-mono text-mono-sm">Instrument Serif + Geist</span>
      </div>
    </aside>
  );
}
