"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { Check } from "@phosphor-icons/react/dist/ssr";

const tiers = [
  {
    id: "builder",
    group: "G3",
    name: "Builder",
    credits: "7,560",
    perks: [
      "Dedicated CSM on every role",
      "Full Welocity portal access",
      "Invitation to partnership events",
    ],
  },
  {
    id: "pioneer",
    group: "G2",
    name: "Pioneer",
    credits: "12,285",
    perks: [
      "Named CSM with priority access",
      "Reserved seat at every session",
      "Annual hiring strategy review",
    ],
  },
  {
    id: "vanguard",
    group: "G1",
    name: "Vanguard",
    credits: "17,010",
    featured: true,
    perks: [
      "Named CSM with quarterly reviews",
      "Bespoke hiring analytics",
      "Take the stage at partnership events",
    ],
    peak: 340200,
  },
];

export function TierScroll() {
  const reduce = useReducedMotion();

  return (
    <section id="pricing" className="section-breathe section-dark">
      <div className="wrap mb-12 md:mb-16">
        <Reveal>
          <h2 className="max-w-[22ch] font-display text-[clamp(1.85rem,3.8vw,3rem)] font-bold text-white">
            Member tiers scale with your credit balance
          </h2>
          <p className="mt-4 max-w-[50ch] leading-[1.65] text-ink-muted">
            Higher tiers unlock larger credit peaks per placement. Your portal
            shows where you stand and what the next level requires.
          </p>
        </Reveal>
      </div>

      <div className="wrap overflow-x-auto pb-4 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max gap-5 pr-6 md:pr-0">
          {tiers.map((tier, i) => (
            <Reveal
              key={tier.id}
              delay={i * 0.06}
              className="w-[min(88vw,340px)] shrink-0 snap-center md:w-[360px]"
            >
              <motion.article
                whileHover={reduce ? undefined : { y: -4 }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                className={`hover-lift hover-glow flex h-full flex-col rounded-[var(--radius-lg)] border p-7 ${
                  tier.featured
                    ? "shadow-lift border-black/25 bg-white ring-2 ring-white/20"
                    : "shadow-soft border-line bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-line-strong px-2 py-0.5 font-display text-xs font-bold text-ink-muted">
                      {tier.group}
                    </span>
                    <span className="font-display font-semibold">
                      {tier.name}
                    </span>
                  </div>
                  {tier.featured && (
                    <span className="rounded-full bg-black px-2.5 py-1 font-display text-[0.65rem] font-bold text-white">
                      Best value
                    </span>
                  )}
                </div>

                <p className="mt-8 font-display text-sm text-ink-subtle">
                  Peak credits per placement
                </p>
                <p className="mt-1 font-display text-4xl font-bold tracking-tight text-accent">
                  ₹{tier.credits}
                </p>

                <ul className="mt-8 flex flex-1 flex-col gap-3">
                  {tier.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-2 text-sm text-ink-muted"
                    >
                      <Check
                        size={16}
                        weight="bold"
                        className="mt-0.5 shrink-0 text-accent"
                        aria-hidden
                      />
                      {perk}
                    </li>
                  ))}
                </ul>

                {tier.peak && (
                  <div className="mt-8 border-t border-line pt-6">
                    <p className="text-xs text-ink-subtle">
                      Across 20 placements a year
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold tabular-nums text-ink">
                      ₹<CountUp end={tier.peak} format="indian" />
                    </p>
                  </div>
                )}
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
