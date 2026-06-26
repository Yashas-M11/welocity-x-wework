import { BrandLogo } from "@/components/ui/BrandLogo";
import { Reveal } from "@/components/ui/Reveal";

const facts = [
  { value: "₹30,000", label: "saved vs market, per hire" },
  { value: "12 months", label: "credit validity per cycle" },
  { value: "₹0", label: "enrolment cost" },
];

export function OfferSection() {
  return (
    <section className="section-breathe section-dark">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
          <Reveal>
            <div className="flex items-center gap-3">
              <BrandLogo brand="wework" className="h-4 md:h-5" tone="dark" />
              <span className="text-sm font-medium text-on-dark-muted">
                Member pricing
              </span>
            </div>

            <p className="mt-8 font-display text-[clamp(4rem,13vw,7.5rem)] font-bold leading-[0.88] tracking-[-0.04em] tabular-nums text-white">
              7%
            </p>

            <p className="mt-6 max-w-[34ch] text-lg leading-[1.65] text-on-dark-muted">
              Per hire. Around 30% below typical agency rates. Locked for every
              WeWork India member company.
            </p>

            <div className="mt-10 max-w-md space-y-4 border-t border-white/12 pt-8">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm text-on-dark-muted">Market rate</span>
                <span className="font-display text-lg font-semibold tabular-nums text-on-dark-subtle line-through decoration-white/25">
                  10-12%
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium text-white">Member rate</span>
                <span className="font-display text-2xl font-bold tabular-nums text-accent-cyan">
                  7%
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="hover-lift overflow-hidden rounded-[var(--radius-lg)] border border-white/12 bg-white shadow-lift">
              <div className="panel-dark-bar px-7 py-4 md:px-8">
                <p className="font-display text-sm font-semibold text-white">
                  What members get
                </p>
              </div>
              <ul className="px-7 md:px-8">
                {facts.map((fact) => (
                  <li
                    key={fact.label}
                    className="grid grid-cols-[1fr_1.2fr] items-baseline gap-4 border-b border-black/8 py-5 last:border-b-0"
                  >
                    <span className="font-display text-xl font-bold tabular-nums text-black md:text-2xl">
                      {fact.value}
                    </span>
                    <span className="text-sm leading-snug text-ink-muted">
                      {fact.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
