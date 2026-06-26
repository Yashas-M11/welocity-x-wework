import Image from "next/image";
import { images } from "@/lib/images";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";

export function EnrollBand() {
  return (
    <section
      id="enrol"
      className="section-breathe relative overflow-hidden"
    >
      <Image
        src={images.enrolBg}
        alt=""
        fill
        className="img-minimal object-cover object-center"
        sizes="100vw"
      />
      <div className="hero-photo-scrim absolute inset-0" aria-hidden />

      <div className="wrap relative">
        <Reveal className="glass-panel mx-auto max-w-2xl rounded-[var(--radius-xl)] px-8 py-12 text-center md:px-12 md:py-14">
          <div className="mb-8 flex items-center justify-center gap-4">
            <BrandLogo brand="wework" className="h-6" />
            <span className="font-display text-lg text-ink-subtle">×</span>
            <BrandLogo brand="welocity" className="h-8" />
          </div>

          <h2 className="font-display text-[clamp(1.85rem,4vw,3rem)] font-bold leading-[1.08] tracking-[-0.035em]">
            Ready to enrol?
          </h2>
          <p className="mx-auto mt-4 max-w-[42ch] text-base leading-[1.65] text-ink-muted md:text-lg">
            Free for every WeWork India member company. Your first confirmed
            hire starts the credits clock.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton
              href="mailto:partners@welocity.ai?subject=WeWork%20Member%20Programme%20Enrolment"
            >
              Enrol free
            </MagneticButton>
            <MagneticButton href="#pricing" variant="ghost">
              View tiers
            </MagneticButton>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-ink-muted">
            <a
              href="mailto:partners@welocity.ai"
              className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-accent"
            >
              partners@welocity.ai
            </a>{" "}
            or your WeWork relationship manager
          </p>
        </Reveal>
      </div>
    </section>
  );
}
