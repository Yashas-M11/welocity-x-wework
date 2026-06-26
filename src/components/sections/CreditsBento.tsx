"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { images } from "@/lib/images";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight, Coins, Sparkle } from "@phosphor-icons/react";

export function CreditsBento() {
  const reduce = useReducedMotion();

  return (
    <section className="section-breathe section-surface">
      <div className="wrap">
        <Reveal>
          <h2 className="max-w-[18ch] font-display text-[clamp(2rem,4vw,3rem)] font-bold">
            Every hire earns Welocity Credits
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-12 lg:grid-rows-2 md:mt-20">
          <Reveal className="lg:col-span-7 lg:row-span-2">
            <motion.div
              whileHover={reduce ? undefined : { y: -4 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="hover-lift flex h-full min-h-[300px] flex-col overflow-hidden rounded-[var(--radius-lg)] border border-black/10 bg-white shadow-lift"
            >
              <div className="panel-dark-bar flex items-center justify-between px-8 py-4 md:px-10">
                <div className="flex items-center gap-3">
                  <BrandLogo brand="wework" className="h-5" tone="dark" />
                  <span className="text-sm text-white/70">member</span>
                </div>
                <span className="font-display text-sm font-semibold tracking-wide text-white">
                  Welocity
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-8 md:p-10">
                <p className="text-sm font-medium text-ink-muted">
                  Credits on this hire
                </p>
                <div>
                  <p className="font-display text-[clamp(2.75rem,6vw,4.5rem)] font-bold leading-none tracking-tight text-black">
                    ₹17,010
                  </p>
                  <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-ink-muted">
                    Redeem against any Welocity invoice within 12 months. Climb
                    tiers as your balance grows.
                  </p>
                </div>
              </div>
            </motion.div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-5">
            <div className="group hover-lift relative h-full min-h-[180px] overflow-hidden rounded-[var(--radius-lg)] border border-black/10 shadow-soft">
              <Image
                src={images.credits}
                alt="WeWork India coworking workspace"
                fill
                className="img-minimal object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 35vw"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="grid h-full min-h-[140px] grid-cols-2 gap-4">
              <div className="hover-lift hover-glow flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-5 shadow-soft">
                <Coins size={24} weight="duotone" className="text-black" aria-hidden />
                <p className="text-sm font-semibold">12-month validity</p>
              </div>
              <div className="hover-lift flex flex-col justify-between rounded-2xl border border-black/15 bg-black p-5 text-white shadow-lift">
                <Sparkle
                  size={24}
                  weight="duotone"
                  className="text-white/85"
                  aria-hidden
                />
                <p className="text-sm font-semibold">Better CX, more credits</p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.14} className="mt-8">
          <div className="hover-lift flex items-center gap-3 rounded-2xl border border-black/10 bg-white px-6 py-4 text-sm text-ink-muted shadow-soft">
            <ArrowRight size={18} className="shrink-0 text-black" aria-hidden />
            Hire, earn, redeem on the next invoice. The loop rewards repeat hiring.
          </div>
        </Reveal>
      </div>
    </section>
  );
}
