"use client";

import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { navVisibility, pageScrollY } from "@/lib/scroll";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { MagneticButton } from "@/components/ui/MagneticButton";

const links = [
  { href: "#partnership", label: "Partnership" },
  { href: "#process", label: "Process" },
  { href: "#pricing", label: "Pricing" },
];

export function Nav() {
  const reduce = useReducedMotion();
  const visible = useSpring(navVisibility, {
    stiffness: 420,
    damping: 42,
    mass: 0.75,
  });

  const headerY = useTransform(visible, [0, 1], [-88, 0]);
  const headerOpacity = visible;

  const shellScale = useTransform(pageScrollY, [0, 160], [1, reduce ? 1 : 0.96]);
  const shellBlur = useTransform(pageScrollY, [0, 160], [14, reduce ? 14 : 22]);

  const shellShadow = useTransform(
    pageScrollY,
    [0, 160],
    [
      "0 2px 12px oklch(0.12 0.008 265 / 0.06)",
      "0 16px 48px oklch(0.12 0.008 265 / 0.18)",
    ],
  );

  const shellBg = useTransform(
    pageScrollY,
    [0, 160],
    ["oklch(1 0 0 / 0.88)", "oklch(1 0 0 / 0.97)"],
  );

  const shellBorder = useTransform(
    pageScrollY,
    [0, 160],
    [
      "oklch(0.12 0.008 265 / 0.1)",
      "oklch(0.12 0.008 265 / 0.24)",
    ],
  );

  const backdropFilter = useMotionTemplate`blur(${shellBlur}px) saturate(1.35)`;
  const pointerEvents = useTransform(visible, (v) =>
    v < 0.15 ? "none" : "auto",
  );

  return (
    <motion.header
      initial={reduce ? false : { opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      style={{ y: headerY, opacity: headerOpacity, pointerEvents }}
      className="pointer-events-none fixed inset-x-0 top-4 z-[200] md:top-6"
    >
      <div className="wrap pointer-events-auto">
        <motion.div
          style={{
            scale: shellScale,
            boxShadow: shellShadow,
            backgroundColor: shellBg,
            borderColor: shellBorder,
            backdropFilter,
            WebkitBackdropFilter: backdropFilter,
          }}
          className="flex items-center justify-between gap-3 rounded-full border px-3 py-2 md:gap-4 md:px-5 md:py-2.5"
        >
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2.5 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <BrandLogo brand="welocity" className="h-5 md:h-6" priority />
            <span className="text-ink-subtle" aria-hidden>
              ×
            </span>
            <BrandLogo brand="wework" className="h-3.5 md:h-4" priority />
          </a>

          <nav
            className="hidden items-center gap-0.5 lg:flex"
            aria-label="Primary"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium text-ink-muted transition-[color,background-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 hover:bg-black/[0.06] hover:text-ink hover:shadow-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <MagneticButton
              href="https://welocity.ai"
              variant="ghost"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 text-xs sm:px-4 sm:text-sm"
            >
              Sign in
            </MagneticButton>
            <MagneticButton href="#enrol" className="px-4 py-2 text-sm md:px-5">
              Enrol free
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
}
