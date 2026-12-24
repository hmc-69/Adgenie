import { useState } from "react";
import { Link } from "react-router-dom";
import { artwork } from "../../data/artwork";
import { ArrowRight, SlidersHorizontal } from "lucide-react";
export function HeroSection() {
  const [mode, setMode] = useState(0);
  return (
    <section className="border-b border-outline-variant">
      <div className="max-w-page mx-auto px-gutter-md md:px-gutter-xl py-section md:py-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm text-on-surface-variant">
              <span
                className="w-2 h-2 rounded-full bg-secondary"
                aria-hidden="true"
              ></span>
              <span className="font-mono text-mono-sm uppercase tracking-wider">
                Creative Advertising Workspace
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              From a single product
              <br />
              to an{" "}
              <span className="font-display italic text-secondary">
                entire campaign.
              </span>
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Turn your product into on-brand advertisements, engaging videos
              and smarter campaigns, all in one creative workspace.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-control bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change"
              >
                <span className="text-label-lg font-label">Start Creating</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-control bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-lg hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change"
              >
                <span className="text-label-lg font-label">
                  See How It Works
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden">
              <div className="px-gutter-md py-gutter-sm border-b border-outline-variant bg-surface-container-low flex flex-wrap items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-on-surface">
                    StrideX · Velocity X2
                  </span>
                  <span className="font-mono text-mono-sm text-on-surface-variant hidden sm:inline">
                    · Layer Composition
                  </span>
                </div>
                <div
                  className="flex items-center flex-wrap gap-1"
                  role="group"
                  aria-label="Hero format preview"
                >
                  {["All Formats", "Before / After", "Video Timeline"].map(
                    (label, i) => (
                      <button
                        key={label}
                        type="button"
                        aria-pressed={mode === i}
                        onClick={() => setMode(i)}
                        className="px-2 py-1 rounded-sm font-label text-label-md border border-transparent text-on-surface-variant hover:text-on-surface aria-pressed:bg-white aria-pressed:border-outline-variant aria-pressed:text-on-surface"
                      >
                        {label}
                      </button>
                    ),
                  )}
                </div>
              </div>
              {mode === 0 && (
                <div
                  id="hero-mode-collection"
                  className="p-gutter-lg bg-surface-container-low grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-stretch"
                >
                  <div className="md:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-sm p-gutter-sm flex flex-col justify-between gap-gutter-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-mono-sm text-on-surface-variant">
                        SOURCE ASSET
                      </span>
                      <span className="font-mono text-mono-sm text-primary">
                        Cutout
                      </span>
                    </div>
                    <div className="relative aspect-square bg-surface rounded-sm border border-outline-variant overflow-hidden">
                      <img
                        src={artwork.runner}
                        alt="Original StrideX running shoe product photograph"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-3 border border-secondary pointer-events-none">
                        <span className="absolute -top-1 -left-1 w-2 h-2 bg-surface-container-lowest border border-secondary"></span>
                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-surface-container-lowest border border-secondary"></span>
                        <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-surface-container-lowest border border-secondary"></span>
                        <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-surface-container-lowest border border-secondary"></span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between font-mono text-mono-sm text-on-surface-variant">
                      <span>X: 120 Y: 84</span>
                      <span>PNG · Alpha</span>
                    </div>
                  </div>

                  <div className="md:col-span-4 bg-on-surface rounded-sm overflow-hidden border border-outline-variant relative aspect-[3/4] md:aspect-auto flex flex-col justify-between p-gutter-md">
                    <img
                      src={artwork.runner}
                      alt="StrideX vertical story advertisement"
                      className="absolute inset-0 w-full h-full object-cover opacity-85"
                    />
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="font-mono text-mono-sm text-on-primary tracking-wider">
                        STRIDEX
                      </span>
                      <span className="font-mono text-mono-sm text-on-primary/80">
                        9:16 STORY
                      </span>
                    </div>
                    <div className="relative z-10 bg-on-surface/75 p-gutter-sm rounded-sm border border-on-primary/20">
                      <p className="font-display text-headline-lg text-on-primary leading-none mb-1">
                        Run Beyond <em className="italic">Limits</em>
                      </p>
                      <span className="inline-flex items-center gap-1 font-label text-label-sm text-on-secondary bg-secondary px-gutter-sm py-0.5 rounded-sm">
                        Shop Velocity X2
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-4 flex flex-col gap-gutter-md">
                    <div className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-sm p-gutter-sm flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-mono-sm text-on-surface-variant">
                          1:1 POSTER
                        </span>
                        <span className="font-mono text-mono-sm text-success">
                          94/100
                        </span>
                      </div>
                      <div className="my-gutter-xs aspect-[16/10] rounded-sm overflow-hidden border border-outline-variant relative">
                        <img
                          src={artwork.runner}
                          alt="StrideX square social poster"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-2 left-2 bg-surface-container-lowest/95 px-gutter-sm py-0.5 rounded-sm border border-outline-variant">
                          <span className="font-display text-title-md text-on-surface">
                            Carbon Plate Propulsion
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between font-mono text-mono-sm text-on-surface-variant">
                        <span>Instrument Serif</span>
                        <span>48px</span>
                      </div>
                    </div>

                    <div className="bg-primary text-on-primary rounded-sm p-gutter-sm flex flex-col gap-1 border border-primary">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-mono-sm text-primary-container">
                          16:9 BANNER
                        </span>
                        <SlidersHorizontal
                          className="w-3.5 h-3.5 text-primary-container"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="font-display text-title-lg text-on-primary">
                        Built for race day.
                      </p>
                      <span className="font-mono text-mono-sm text-primary-container">
                        Alignment guides locked
                      </span>
                    </div>
                  </div>
                </div>
              )}
              {mode === 1 && (
                <div
                  id="hero-mode-cutout"
                  className="p-gutter-lg bg-surface-container-low"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="bg-surface-container-lowest border border-outline-variant rounded-sm p-gutter-sm">
                      <span className="block font-mono text-mono-sm text-on-surface-variant mb-gutter-xs">
                        BEFORE · ORIGINAL UPLOAD
                      </span>
                      <img
                        src={artwork.runner}
                        alt="Original product photo"
                        className="w-full aspect-[4/3] object-cover rounded-sm"
                      />
                    </div>
                    <div className="bg-surface-container-lowest border border-outline-variant rounded-sm p-gutter-sm">
                      <span className="block font-mono text-mono-sm text-secondary mb-gutter-xs">
                        AFTER · STUDIO COMPOSITION
                      </span>
                      <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-primary">
                        <img
                          src={artwork.runner}
                          alt="Composed studio advertisement"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-on-surface/75 via-transparent to-transparent flex items-end p-gutter-md">
                          <p className="font-display text-headline-sm text-on-primary">
                            Velocity X2 · ₹12,499
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {mode === 2 && (
                <div
                  id="hero-mode-video"
                  className="p-gutter-lg bg-surface-container-low flex flex-col gap-gutter-md"
                >
                  <div className="aspect-video bg-surface-container-lowest border border-outline-variant rounded-sm overflow-hidden relative">
                    <img
                      src={artwork.headphones}
                      alt="Video preview frame"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-gutter-sm left-gutter-sm right-gutter-sm bg-surface-container-lowest/95 border border-outline-variant px-gutter-md py-gutter-xs rounded-sm flex items-center justify-between">
                      <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                        00:04.12 / 00:15.00
                      </span>
                      <span className="font-label text-label-sm text-on-surface">
                        Scene 02 · Product Pan
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-gutter-xs font-mono text-mono-sm">
                    <div className="p-gutter-sm rounded-sm bg-primary-container text-on-primary-container border border-primary/30">
                      01 Hook · 3s
                    </div>
                    <div className="p-gutter-sm rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface">
                      02 Product · 5s
                    </div>
                    <div className="p-gutter-sm rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface">
                      03 Detail · 4s
                    </div>
                    <div className="p-gutter-sm rounded-sm bg-secondary-container text-on-secondary-container border border-secondary/30">
                      04 CTA · 3s
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
