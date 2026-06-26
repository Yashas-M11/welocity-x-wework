"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import clsx from "clsx";
import type { ReactNode } from "react";

type MagneticButtonProps = {
  variant?: "primary" | "ghost";
  children: ReactNode;
  href: string;
  className?: string;
  target?: string;
  rel?: string;
};

export function MagneticButton({
  variant = "primary",
  className,
  children,
  href,
  target,
  rel,
}: MagneticButtonProps) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 18 });
  const springY = useSpring(y, { stiffness: 180, damping: 18 });

  return (
    <motion.a
      style={reduce ? undefined : { x: springX, y: springY }}
      onPointerMove={
        reduce
          ? undefined
          : (e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              x.set((e.clientX - rect.left - rect.width / 2) * 0.18);
              y.set((e.clientY - rect.top - rect.height / 2) * 0.22);
            }
      }
      onPointerLeave={
        reduce
          ? undefined
          : () => {
              x.set(0);
              y.set(0);
            }
      }
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-sm font-semibold whitespace-nowrap",
        "transition-[transform,box-shadow,background-color,border-color] duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)]",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        "active:scale-[0.97]",
        variant === "primary" &&
          "bg-black text-white shadow-soft hover:bg-ink hover:shadow-lift",
        variant === "ghost" &&
          "border border-black/15 bg-white/92 text-ink shadow-soft backdrop-blur-md hover:border-black/30 hover:bg-white hover:shadow-lift",
        className,
      )}
      href={href}
      target={target}
      rel={rel}
    >
      {children}
    </motion.a>
  );
}
