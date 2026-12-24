import { useState } from "react";
import { Link } from "react-router-dom";
import { artwork } from "../data/artwork";
import { ArrowRight } from "lucide-react";
import { PublicNavbar } from "../components/landing/PublicNavbar";
import { HeroSection } from "../components/landing/HeroSection";
import { ProductTransformation } from "../components/landing/ProductTransformation";
import { CreativeShowcase } from "../components/landing/CreativeShowcase";
import { FeatureShowcase } from "../components/landing/FeatureShowcase";
import { PublicFooter } from "../components/landing/PublicFooter";
function WorkflowSection() {
  return (
    <section id="how-it-works" className="border-b border-outline-variant">
      <div className="max-w-page mx-auto px-gutter-md md:px-gutter-xl py-section-lg">
        <div className="mb-gutter-xl">
          <span className="font-mono text-mono-sm text-secondary uppercase tracking-wider">
            How It Works
          </span>
          <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface mt-gutter-xs">
            Four deliberate stages.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-outline-variant">
          <div className="py-gutter-lg lg:pr-gutter-lg border-b lg:border-b-0 lg:border-r border-outline-variant flex flex-col gap-gutter-sm">
            <span className="font-display text-display-md text-secondary leading-none">
              01
            </span>
            <h3 className="font-title text-title-lg text-on-surface mt-gutter-sm">
              Build your brand
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Upload your brand identity and product assets.
            </p>
          </div>
          <div className="py-gutter-lg lg:px-gutter-lg border-b lg:border-b-0 lg:border-r border-outline-variant flex flex-col gap-gutter-sm">
            <span className="font-display text-display-md text-on-surface-variant leading-none">
              02
            </span>
            <h3 className="font-title text-title-lg text-on-surface mt-gutter-sm">
              Plan your campaign
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Discover audiences, strategies and creative directions.
            </p>
          </div>
          <div className="py-gutter-lg lg:px-gutter-lg border-b lg:border-b-0 lg:border-r border-outline-variant flex flex-col gap-gutter-sm">
            <span className="font-display text-display-md text-on-surface-variant leading-none">
              03
            </span>
            <h3 className="font-title text-title-lg text-on-surface mt-gutter-sm">
              Create and customize
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Generate editable image and video advertisements.
            </p>
          </div>
          <div className="py-gutter-lg lg:pl-gutter-lg flex flex-col gap-gutter-sm">
            <span className="font-display text-display-md text-primary leading-none">
              04
            </span>
            <h3 className="font-title text-title-lg text-on-surface mt-gutter-sm">
              Evaluate and improve
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Analyze creative quality and optimize campaign performance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
function FinalCTA() {
  return (
    <section className="bg-primary text-on-primary">
      <div className="max-w-page mx-auto px-gutter-md md:px-gutter-xl py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-primary text-balance">
            Your next campaign
            <br />
            <span className="font-display italic">starts here.</span>
          </h2>
          <p className="font-body text-body-lg text-primary-container max-w-prose">
            Bring your products, ideas and brand together in one creative
            workspace.
          </p>
          <div className="pt-gutter-sm">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-[6px] bg-surface-container-lowest text-on-surface font-label text-label-lg hover:bg-surface-container-low transition-colors duration-state-change"
            >
              <span className="text-label-lg font-label">Start Creating</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5 grid grid-cols-2 gap-gutter-md items-start">
          <img
            loading="lazy"
            src={artwork.tailoring}
            alt="Editorial fashion campaign"
            className="aspect-[3/4] w-full object-cover rounded-sm border border-on-primary/20"
          />
          <div className="pt-gutter-lg">
            <img
              loading="lazy"
              src={artwork.coffee}
              alt="BeanAura coffee campaign"
              className="aspect-[3/4] w-full object-cover rounded-sm border border-on-primary/20"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
export function LandingPage() {
  const [feature, setFeature] = useState(0);
  return (
    <>
      <PublicNavbar />
      <main id="top">
        <HeroSection />
        <ProductTransformation />
        <CreativeShowcase />
        <FeatureShowcase active={feature} onChange={setFeature} />
        <WorkflowSection />
        <FinalCTA />
      </main>
      <PublicFooter onChange={setFeature} />
    </>
  );
}
