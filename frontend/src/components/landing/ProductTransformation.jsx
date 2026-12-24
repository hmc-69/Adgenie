import { artwork } from "../../data/artwork";
import { useState } from "react";
import { stages } from "../../data/landingContent";
export function ProductTransformation() {
  const [stage, select] = useState(stages[0]);
  return (
    <section
      id="transformation"
      className="border-b border-outline-variant bg-surface-container-lowest"
    >
      <div className="max-w-page mx-auto px-gutter-md md:px-gutter-xl py-section-lg">
        <div className="mb-gutter-xl max-w-2xl">
          <span className="font-mono text-mono-sm text-secondary uppercase tracking-wider">
            Transformation Sequence
          </span>
          <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface mt-gutter-xs">
            One product.
            <br />
            <span className="font-display italic">
              Endless creative possibilities.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col border-t border-b border-outline-variant">
            {stages.map((item, i) => (
              <button
                key={item.badge}
                type="button"
                aria-pressed={stage === item}
                onClick={() => select(item)}
                className="group text-left py-4 px-2 hover:bg-surface-container-low aria-pressed:bg-surface-container-low flex items-start gap-4 transition-colors duration-state-change"
              >
                <span className="font-mono text-mono-md text-on-surface-variant group-aria-pressed:text-secondary shrink-0">
                  0{i + 1}
                </span>
                <span>
                  <span className="block font-title text-title-md">
                    {item.label}
                  </span>
                  <span className="block text-body-sm text-on-surface-variant mt-1">
                    {item.summary}
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div
            aria-live="polite"
            className="lg:col-span-7 lg:sticky lg:top-24 bg-surface border border-outline-variant rounded-md p-gutter-lg"
          >
            <div className="flex items-center justify-between pb-gutter-sm mb-gutter-md border-b border-outline-variant">
              <span className="font-mono text-mono-sm text-secondary uppercase">
                {stage.badge}
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant">
                {stage.meta}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
              <div className="relative md:col-span-7 overflow-hidden rounded-sm">
                <img
                  loading="lazy"
                  key={stage.badge}
                  src={artwork[stage.image]}
                  alt={stage.title + " " + stage.meta}
                  className="enter w-full aspect-square object-cover rounded-sm border border-outline-variant"
                />
                {stage.meta === "BeanAura · Brand Kit" && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-4 left-4 flex gap-1 bg-white rounded-sm p-2"
                  >
                    <span className="size-6 bg-primary" />
                    <span className="size-6 bg-secondary" />
                    <span className="size-6 bg-surface-dim" />
                  </span>
                )}
              </div>
              <div className="md:col-span-5 flex flex-col gap-gutter-md">
                <h4 className="font-display text-headline-lg text-on-surface">
                  {stage.title}
                </h4>
                <p className="font-body text-body-md text-on-surface-variant">
                  {stage.desc}
                </p>
                <div className="p-gutter-sm bg-surface-container-lowest border border-outline-variant rounded-sm font-mono text-mono-sm text-on-surface-variant">
                  <span>{stage.spec}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
