"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    title: "Tell Octo the role",
    body: "Skills, seniority, start date. Thirty seconds. No ATS disruption.",
  },
  {
    title: "Octo screens continuously",
    body: "500+ data points per candidate while your team keeps building.",
  },
  {
    title: "Interviews run automatically",
    body: "AI video, skills scoring, and confidence ratings for every match.",
  },
  {
    title: "Shortlist lands in 48 hours",
    body: "Interview-ready, 98% pre-verified. You choose who to meet.",
  },
];

export function ProcessTimeline() {
  const reduce = useReducedMotion();

  return (
    <section id="process" className="section-breathe section-grid-strong">
      <div className="wrap">
        <Reveal>
          <h2 className="max-w-[20ch] font-display text-[clamp(2rem,4vw,3rem)] font-bold">
            From open role to signed offer
          </h2>
        </Reveal>

        <div className="mt-16 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] md:mt-20 md:grid md:grid-cols-2 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden">
          {steps.map((step, i) => (
            <Reveal
              key={step.title}
              delay={i * 0.05}
              className="w-[min(84vw,360px)] shrink-0 snap-center md:w-auto"
            >
              <motion.article
                whileHover={reduce ? undefined : { y: -5, scale: 1.01 }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                className="hover-lift hover-glow flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-black/10 bg-white shadow-soft"
              >
                <div className="panel-dark-bar px-7 py-3 md:px-8">
                  <p className="font-display text-sm font-semibold tabular-nums text-white">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-8">
                <h3 className="font-display text-xl font-semibold md:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-[1.65] text-ink-muted">
                  {step.body}
                </p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
