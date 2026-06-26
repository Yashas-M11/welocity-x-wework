"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { images } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";
import { Check, X } from "@phosphor-icons/react";

const positives = [
  "Risk-free engagement",
  "No contracts or quotas",
  "Full transparency",
  "ISO 27001 certified",
];

const negatives = [
  "A job board",
  "A marketplace",
  "A freelance platform",
  "A resume database",
];

export function TalentSpotlight() {
  const reduce = useReducedMotion();

  return (
    <section className="section-breathe section-dark overflow-hidden">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <motion.div
            whileHover={reduce ? undefined : { scale: 1.01 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="hover-lift relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] border border-white/12 shadow-lift"
          >
            <Image
              src={images.talent}
              alt="WeWork India workspace interior"
              fill
              className="img-minimal object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
        </Reveal>

        <Reveal delay={0.08} className="order-1 lg:order-2">
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-tight text-white">
            Verified talent, not resume noise.
          </h2>
          <p className="mt-5 max-w-[46ch] text-lg leading-[1.65] text-on-dark-muted">
            Every candidate arrives with a match score, verified skills, and
            interview recordings. Your team spends time deciding, not digging.
          </p>

          <div className="hover-lift mt-8 overflow-hidden rounded-[var(--radius-lg)] border border-white/12 bg-white shadow-lift">
            <div className="panel-dark-bar px-6 py-3">
              <p className="text-sm font-medium text-white/80">Example match score</p>
            </div>
            <div className="px-6 py-5">
              <p className="font-display text-4xl font-bold tabular-nums text-black">
                96%
              </p>
            </div>
          </div>

          <ul className="mt-8 space-y-2">
            {positives.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-on-dark-muted"
              >
                <Check size={16} weight="bold" className="text-white" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <ul className="mt-4 space-y-2">
            {negatives.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-on-dark-subtle line-through decoration-white/25"
              >
                <X size={16} weight="bold" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
