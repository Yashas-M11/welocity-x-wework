import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";

const metrics = [
  { end: 97, suffix: "%", label: "AI assessment accuracy" },
  { end: 48, label: "hours to shortlist" },
  { end: 10, suffix: "x", label: "more hires, same team" },
  { end: 98, suffix: "%", label: "candidates pre-verified" },
];

export function ProofStrip() {
  return (
    <section className="section-breathe section-stripe">
      <div className="wrap">
        <Reveal>
          <p className="max-w-[28ch] font-display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-snug text-ink">
            Enterprise speed without enterprise drag.
          </p>
        </Reveal>

        <Reveal delay={0.06} className="mt-12">
          <div className="panel-dark hover-lift rounded-[var(--radius-lg)] px-6 py-10 md:px-10 md:py-12">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {metrics.map((m, i) => (
                <div key={m.label} className={i > 0 ? "md:border-l md:border-white/10 md:pl-8" : ""}>
                  <p className="font-display text-[clamp(2.25rem,4.5vw,3.25rem)] font-bold leading-none tracking-tight tabular-nums text-white">
                    <CountUp end={m.end} suffix={m.suffix} />
                  </p>
                  <p className="mt-2 text-sm leading-snug text-on-dark-muted">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
