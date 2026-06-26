import { Reveal } from "@/components/ui/Reveal";

const stats = [
  { value: "7%", label: "member hire rate" },
  { value: "48h", label: "to shortlist" },
  { value: "₹0", label: "to enrol" },
];

export function HeroStats() {
  return (
    <section className="border-b border-line bg-white py-8 md:py-10" aria-label="Programme highlights">
      <div className="wrap">
        <Reveal>
          <div className="grid grid-cols-3 gap-4 md:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="border-t-2 border-ink pt-4">
                <p className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-none tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-ink-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
