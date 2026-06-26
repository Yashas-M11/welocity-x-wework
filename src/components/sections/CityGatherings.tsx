"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { images } from "@/lib/images";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Reveal } from "@/components/ui/Reveal";

const cities = [
  {
    code: "BOM",
    city: "Mumbai",
    venue: "WeWork BKC",
    topic:
      "Hiring sessions with founders, CHROs, and talent leaders on speed and role design.",
  },
  {
    code: "BLR",
    city: "Bengaluru",
    venue: "WeWork Outer Ring Road",
    topic: "Technical hiring loops for engineering teams scaling fast.",
  },
  {
    code: "DEL",
    city: "Delhi NCR",
    venue: "WeWork Gurugram",
    topic: "From open role to signed offer for people leaders in NCR.",
  },
  {
    code: "HYD",
    city: "Hyderabad",
    venue: "WeWork HITEC City",
    topic: "Scaling headcount without scaling recruiting overhead.",
  },
  {
    code: "PNQ",
    city: "Pune",
    venue: "WeWork Baner",
    topic: "Candidate experience as a hiring advantage.",
  },
];

export function CityGatherings() {
  const [active, setActive] = useState(0);
  const current = cities[active];
  const reduce = useReducedMotion();

  return (
    <section id="events" className="section-breathe section-mesh">
      <div className="wrap grid items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
        <Reveal className="h-full min-h-0">
          <motion.div
            layout={!reduce}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="hover-lift relative h-full min-h-[240px] overflow-hidden rounded-[var(--radius-lg)] border border-black/10 shadow-lift"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.code}
                initial={reduce ? false : { opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={images.cities[active]}
                  alt={`WeWork workspace in ${current.city}`}
                  fill
                  className="img-minimal object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </Reveal>

        <Reveal delay={0.08} className="h-full min-h-0">
          <motion.div
            layout={!reduce}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="panel-dark hover-lift flex h-full flex-col rounded-[var(--radius-lg)] p-7 md:p-8"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.code}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
              >
                <div className="flex items-center gap-2">
                  <BrandLogo brand="wework" className="h-4" tone="dark" />
                  <span className="text-sm text-on-dark-muted">{current.venue}</span>
                </div>

                <h2 className="mt-4 font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold text-white">
                  Hiring sessions in five cities
                </h2>
                <p className="mt-4 max-w-[42ch] leading-[1.65] text-on-dark-muted">
                  {current.topic}
                </p>
              </motion.div>
            </AnimatePresence>

            <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {cities.map((city, i) => (
                <li key={city.code}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className={`group flex w-full items-center justify-between py-4 text-left transition-[color,transform] duration-200 ${
                      active === i
                        ? "text-white"
                        : "text-on-dark-subtle hover:text-on-dark-muted"
                    }`}
                  >
                    <span className="font-display text-lg font-semibold transition-transform duration-200 group-hover:translate-x-1">
                      {city.city}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 font-display text-sm tabular-nums transition-colors duration-200 ${
                        active === i
                          ? "bg-white text-black"
                          : "bg-white/10 text-on-dark-muted group-hover:bg-white/16"
                      }`}
                    >
                      {city.code}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-on-dark-subtle">
              Practitioner-led sessions inside WeWork spaces. Tier determines
              access from invitation through reserved seats to co-hosting.
            </p>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
