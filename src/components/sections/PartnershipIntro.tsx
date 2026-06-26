import Image from "next/image";
import { images } from "@/lib/images";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Reveal } from "@/components/ui/Reveal";

const pillars = [
  {
    who: "WeWork India",
    brand: "wework" as const,
    title: "Opens the door",
    body: "Every member company can join the programme at no cost. Your workspace membership is the only requirement.",
    accent: false,
  },
  {
    who: "Welocity",
    brand: "welocity" as const,
    title: "Powers the pipeline",
    body: "Octo sources, screens, and verifies talent across 500+ signals. You receive a ranked shortlist in 48 hours.",
    accent: false,
  },
  {
    who: "Together",
    brand: "both" as const,
    title: "Rewards every hire",
    body: "Pay 7% per placement, earn credits back, and join hiring sessions inside WeWork spaces across five cities.",
    accent: true,
  },
];

function PillarLogo({
  brand,
  onDark = false,
}: {
  brand: "wework" | "welocity" | "both";
  onDark?: boolean;
}) {
  if (brand === "both") {
    return (
      <div className="flex items-center gap-3">
        <BrandLogo brand="welocity" className="h-6" tone="dark" />
        <span className="text-white/50">×</span>
        <BrandLogo brand="wework" className="h-5" tone="dark" />
      </div>
    );
  }

  return (
    <BrandLogo
      brand={brand}
      tone={onDark ? "dark" : "light"}
      className={brand === "wework" ? "h-5 md:h-6" : "h-6 md:h-7"}
    />
  );
}

export function PartnershipIntro() {
  return (
    <section id="partnership" className="section-breathe section-surface">
      <div className="wrap">
        <Reveal>
          <h2 className="max-w-[18ch] font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.05]">
            Two brands. One programme built for WeWork members.
          </h2>
          <p className="mt-5 max-w-[52ch] text-lg leading-[1.65] text-ink-muted">
            No separate vendor search. No enrolment fee. If you work from WeWork
            India, you already qualify for preferential hiring through Welocity.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:mt-20 md:grid-cols-3 md:gap-8">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.06}>
              <article
                className={`hover-lift hover-glow flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border shadow-soft ${
                  pillar.accent
                    ? "panel-dark border-white/10"
                    : "border-black/10 bg-white"
                }`}
              >
                <div
                  className={`px-7 py-5 md:px-8 ${
                    pillar.accent
                      ? "border-b border-white/10"
                      : "panel-dark-bar border-b border-white/10"
                  }`}
                >
                  <PillarLogo brand={pillar.brand} onDark />
                  <p
                    className={`mt-3 text-sm font-medium ${
                      pillar.accent ? "text-on-dark-muted" : "text-white/70"
                    }`}
                  >
                    {pillar.who}
                  </p>
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <h3 className="font-display text-xl font-semibold md:text-2xl">
                    {pillar.title}
                  </h3>
                  <p
                    className={`mt-3 flex-1 text-sm leading-[1.65] md:text-[0.95rem] ${
                      pillar.accent ? "text-on-dark-muted" : "text-ink-muted"
                    }`}
                  >
                    {pillar.body}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12} className="mt-14 md:mt-16">
          <div className="hover-lift relative aspect-[21/9] overflow-hidden rounded-2xl border border-black/12 shadow-lift">
            <Image
              src={images.partnership}
              alt="WeWork India member workspace interior"
              fill
              className="img-minimal object-cover object-center"
              sizes="(max-width: 1280px) 100vw, 1200px"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
