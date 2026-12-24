import { useState } from "react";
import { artwork } from "../../data/artwork";
const features = [
  "Creative Studio",
  "Brand Intelligence",
  "Campaign Strategist",
  "Video Studio",
  "AI Ad Critic",
  "Performance Intelligence",
];
export function FeatureShowcase({ active, onChange }) {
  const [headline, setHeadline] = useState("Naturally You.");
  const [square, setSquare] = useState(false);
  return (
    <section
      id="features"
      className="border-b border-outline-variant bg-surface-container-lowest"
    >
      <div className="max-w-page mx-auto px-gutter-md md:px-gutter-xl py-section-lg">
        <div className="mb-gutter-xl">
          <span className="font-mono text-mono-sm text-secondary uppercase tracking-wider">
            Platform Capabilities
          </span>
          <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface mt-gutter-xs">
            Everything your campaign <em className="italic">needs.</em>
          </h2>
        </div>

        <div
          className="flex flex-wrap gap-gutter-xs border-b border-outline-variant pb-gutter-md mb-gutter-xl"
          role="group"
          aria-label="Product features"
        >
          {features.map((label, i) => (
            <button
              type="button"
              key={label}
              aria-pressed={active === i}
              onClick={() => onChange(i)}
              className="choice bg-surface px-4 py-2 rounded-sm font-label text-label-md"
            >
              0{i + 1} {label}
            </button>
          ))}
        </div>
        {active === 0 && (
          <div
            id="feat-studio"
            className="enter grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
          >
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-on-surface-variant">
                CREATIVE STUDIO
              </span>
              <h3 className="font-display text-headline-lg text-on-surface">
                Generate it. <em className="italic">Make it yours.</em>
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Every generated advertisement opens as an editable canvas. Test
                a headline change, switch aspect ratios, and see the campaign
                preview update right here.
              </p>
              <div className="flex flex-col gap-gutter-md pt-gutter-sm border-t border-outline-variant">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface">
                    Edit Headline
                  </span>
                  <input
                    id="demo-headline-input"
                    type="text"
                    value={headline}
                    maxLength={44}
                    onChange={(e) => setHeadline(e.target.value)}
                    className="rounded-control border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span className="font-label text-label-md text-on-surface">
                    Dimensions:
                  </span>
                  <button
                    type="button"
                    className="choice bg-surface px-2 py-1 rounded-sm font-mono text-mono-sm"
                    aria-pressed={!square}
                    onClick={() => setSquare(false)}
                  >
                    4:5 Portrait
                  </button>
                  <button
                    type="button"
                    className="choice bg-surface px-2 py-1 rounded-sm font-mono text-mono-sm"
                    aria-pressed={square}
                    onClick={() => setSquare(true)}
                  >
                    1:1 Square
                  </button>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 bg-surface-container-low border border-outline-variant rounded-md p-gutter-xl flex items-center justify-center min-h-[380px]">
              <div
                id="demo-canvas-box"
                className={
                  "relative w-full rounded-sm overflow-hidden border border-primary bg-on-surface " +
                  (square
                    ? "aspect-square max-w-[300px]"
                    : "aspect-[3/4] max-w-[260px]")
                }
              >
                <img
                  src={artwork.serum}
                  alt="Interactive Creative Studio preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-on-surface/80 via-transparent to-transparent flex flex-col justify-between p-gutter-md">
                  <span className="inline-block self-start px-2 py-0.5 rounded-sm bg-on-surface/85 font-mono text-mono-sm text-on-primary tracking-widest">
                    AETHER
                  </span>
                  <div>
                    <p
                      id="demo-headline-preview"
                      className="font-display text-headline-lg text-on-primary leading-tight"
                    >
                      {headline}
                    </p>
                    <span className="inline-block mt-gutter-xs px-gutter-sm py-1 rounded-sm bg-surface-container-lowest text-on-surface font-label text-label-sm">
                      Explore Serum
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        {active === 1 && (
          <div
            id="feat-brand"
            className="enter grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
          >
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-on-surface-variant">
                BRAND INTELLIGENCE
              </span>
              <h3 className="font-display text-headline-lg text-on-surface">
                Your brand, <em className="italic">understood.</em>
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Upload your guidelines, logos and product catalogues. AdGenie
                learns your brand identity and brings consistency to every
                creative.
              </p>
            </div>
            <div className="lg:col-span-7 bg-surface border border-outline-variant rounded-md p-gutter-lg grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-sm p-gutter-md">
                <span className="font-mono text-mono-sm text-on-surface-variant">
                  EXTRACTED PALETTE
                </span>
                <div className="flex flex-wrap items-center gap-gutter-sm mt-gutter-sm">
                  <span className="w-8 h-8 rounded-sm bg-primary border border-outline-variant"></span>
                  <span className="w-8 h-8 rounded-sm bg-secondary border border-outline-variant"></span>
                  <span className="w-8 h-8 rounded-sm bg-surface border border-outline-variant"></span>
                </div>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-sm p-gutter-md">
                <span className="font-mono text-mono-sm text-on-surface-variant">
                  BRAND VOICE
                </span>
                <p className="font-body text-body-sm text-on-surface mt-gutter-sm">
                  Calm, tactile, botanical precision. Avoids hyperbole.
                </p>
              </div>
            </div>
          </div>
        )}
        {active === 2 && (
          <div
            id="feat-strategist"
            className="enter grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
          >
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-on-surface-variant">
                CAMPAIGN STRATEGIST
              </span>
              <h3 className="font-display text-headline-lg text-on-surface">
                Start with a <em className="italic">smarter</em> strategy.
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Transform campaign objectives into structured customer personas,
                audience archetypes, and channel-specific creative angles.
              </p>
            </div>
            <div className="lg:col-span-7 bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-sm">
                <span className="font-title text-title-md text-on-surface">
                  Persona: Urban Endurance Runner
                </span>
                <span className="font-mono text-mono-sm text-primary">
                  Bengaluru · Mumbai · Delhi
                </span>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">
                Primary Angle: Lightweight carbon propulsion for 5AM training
                sessions. Recommended formats: 4:5 Portrait + 15s Reel.
              </p>
            </div>
          </div>
        )}
        {active === 3 && (
          <div
            id="feat-video"
            className="enter grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
          >
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-on-surface-variant">
                VIDEO STUDIO
              </span>
              <h3 className="font-display text-headline-lg text-on-surface">
                Bring your product <em className="italic">to life.</em>
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Edit individual scenes, adjust voiceover pacing, and refine
                overlay typography on a multi-track browser timeline.
              </p>
            </div>
            <div className="lg:col-span-7 bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <img
                src={artwork.headphones}
                alt="Video studio preview"
                className="w-full aspect-video object-cover rounded-sm border border-outline-variant"
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-xs font-mono text-mono-sm">
                <div className="p-gutter-xs bg-primary-container text-on-primary-container rounded-sm">
                  Video Track · 00:15
                </div>
                <div className="p-gutter-xs bg-surface-container-low border border-outline-variant rounded-sm">
                  Subtitles · Synced
                </div>
                <div className="p-gutter-xs bg-secondary-container text-on-secondary-container rounded-sm">
                  Voiceover · EN-IN
                </div>
              </div>
            </div>
          </div>
        )}
        {active === 4 && (
          <div
            id="feat-critic"
            className="enter grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
          >
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-on-surface-variant">
                AI AD CRITIC
              </span>
              <h3 className="font-display text-headline-lg text-on-surface">
                Know what works <em className="italic">before</em> you publish.
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Inspect creative quality across brand consistency, text
                readability, product visibility, and CTA effectiveness with
                before-and-after scoring.
              </p>
            </div>
            <div className="lg:col-span-7 bg-surface border border-outline-variant rounded-md p-gutter-lg grid grid-cols-2 gap-gutter-md">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-sm p-gutter-md">
                <span className="font-mono text-mono-sm text-warning">
                  BEFORE · 74/100
                </span>
                <p className="font-body text-body-sm text-on-surface-variant mt-gutter-xs">
                  Low CTA contrast against warm stone backdrop.
                </p>
              </div>
              <div className="bg-surface-container-lowest border border-primary rounded-sm p-gutter-md">
                <span className="font-mono text-mono-sm text-success">
                  AFTER · 94/100
                </span>
                <p className="font-body text-body-sm text-on-surface mt-gutter-xs">
                  Primary button contrast lifted to 7.4:1; headline hierarchy
                  balanced.
                </p>
              </div>
            </div>
          </div>
        )}
        {active === 5 && (
          <div
            id="feat-analytics"
            className="enter grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
          >
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-on-surface-variant">
                PERFORMANCE INTELLIGENCE
              </span>
              <h3 className="font-display text-headline-lg text-on-surface">
                Learn from <em className="italic">every</em> campaign.
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Compare predicted CTR against observed campaign results and
                prioritize creative improvements backed by explainable factors.
              </p>
            </div>
            <div className="lg:col-span-7 bg-surface border border-outline-variant rounded-md p-gutter-lg grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              <div>
                <span className="font-mono text-mono-sm text-on-surface-variant">
                  Predicted CTR
                </span>
                <p className="font-headline text-headline-md text-on-surface tabular-nums mt-1">
                  4.28%
                </p>
              </div>
              <div>
                <span className="font-mono text-mono-sm text-on-surface-variant">
                  Avg ROAS
                </span>
                <p className="font-headline text-headline-md text-success tabular-nums mt-1">
                  4.6×
                </p>
              </div>
              <div>
                <span className="font-mono text-mono-sm text-on-surface-variant">
                  Sample Budget
                </span>
                <p className="font-headline text-headline-md text-on-surface tabular-nums mt-1">
                  ₹1,40,000
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
