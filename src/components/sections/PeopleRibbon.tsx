import { Reveal } from "@/components/ui/Reveal";

const highlights = [
  { value: "7%", label: "member rate" },
  { value: "48h", label: "to shortlist" },
  { value: "₹0", label: "to enrol" },
];

export function PeopleRibbon() {
  return (
    <section
      className="section-dark border-b border-white/10 py-12 md:py-16"
      aria-label="Programme highlights"
    >
      <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <Reveal>
          <p className="max-w-[36ch] text-base leading-[1.65] text-ink-muted md:text-lg">
            Built for founders and people leaders hiring from WeWork India
            workspaces.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <dl className="flex flex-wrap gap-8 md:gap-12">
            {highlights.map((item) => (
              <div key={item.label} className="hover-lift rounded-xl px-1">
                <dt className="sr-only">{item.label}</dt>
                <dd className="font-display text-2xl font-bold tabular-nums text-white md:text-3xl">
                  {item.value}
                </dd>
                <dd className="mt-0.5 text-sm text-ink-muted">{item.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
