"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { images } from "@/lib/images";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { MagneticButton } from "@/components/ui/MagneticButton";

const stats = [
  { value: "7%", label: "Member hire rate" },
  { value: "48h", label: "To shortlist" },
  { value: "₹0", label: "To enrol" },
];

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1.06, reduce ? 1.06 : 1.22],
  );
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 72]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]);
  const copyOpacity = useTransform(
    scrollYProgress,
    [0, 0.62],
    [1, reduce ? 1 : 0],
  );
  const dockY = useTransform(scrollYProgress, [0, 1], [16, reduce ? 16 : -8]);
  const dockOpacity = useTransform(
    scrollYProgress,
    [0, 0.55],
    [1, reduce ? 1 : 0.4],
  );

  return (
    <section ref={ref} id="top" className="relative h-[200vh]">
      <div className="sticky top-0 min-h-[100dvh] overflow-hidden">
        <motion.div
          className="absolute inset-0 will-change-transform"
          style={{ scale: imageScale, y: imageY }}
          aria-hidden
        >
          <Image
            src={images.heroBg}
            alt=""
            fill
            className="img-minimal object-cover object-center"
            priority
            sizes="100vw"
          />
          <div className="hero-photo-scrim absolute inset-0" />
        </motion.div>

        <div className="relative z-10 flex min-h-[100dvh] flex-col pt-24 pb-6 md:pb-8">
          <div className="flex flex-1 items-center justify-center">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              style={{ y: copyY, opacity: copyOpacity }}
              className="wrap w-full"
            >
              <div className="mx-auto max-w-[52rem] text-center">
                <div className="mb-6 flex items-center justify-center gap-4">
                  <BrandLogo brand="welocity" priority className="h-6 md:h-7" />
                  <span className="font-display text-lg text-ink-subtle">×</span>
                  <BrandLogo brand="wework" priority className="h-5 md:h-6" />
                </div>

                <h1 className="mx-auto w-max max-w-full font-display text-[clamp(1.65rem,4.2vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.04em] text-ink">
                  <span className="block whitespace-nowrap">WeWork members hire</span>
                  <span className="block whitespace-nowrap text-accent">in 48 hours.</span>
                </h1>

                <p className="mx-auto mt-5 max-w-[44ch] text-base leading-[1.65] text-ink-muted md:text-lg">
                  A partnership between WeWork India and Welocity. AI recruiting
                  at 7% per hire. Free to enrol.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <MagneticButton href="#enrol" variant="primary">
                    Enrol free
                  </MagneticButton>
                  <MagneticButton href="#partnership" variant="ghost">
                    How it works
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.1,
              ease: [0.23, 1, 0.32, 1],
            }}
            style={{ y: dockY, opacity: dockOpacity }}
            className="wrap w-full"
          >
            <div className="hero-stats-dock hover-lift grid grid-cols-3">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`px-4 py-5 md:px-8 md:py-6 ${
                    i > 0 ? "border-l border-black/10" : ""
                  }`}
                >
                  <p className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-none tabular-nums tracking-[-0.02em] text-ink">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs font-medium text-ink-muted md:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
