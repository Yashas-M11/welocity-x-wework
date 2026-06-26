import clsx from "clsx";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "ghost";
  size?: "sm" | "md";
  children: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <a
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold whitespace-nowrap transition-all duration-300",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        "active:scale-[0.98]",
        size === "md" ? "px-6 py-3 text-sm" : "px-4 py-2 text-sm",
        variant === "primary" &&
          "bg-ink text-white hover:-translate-y-0.5 hover:shadow-[0_12px_40px_oklch(0.18_0.012_265/0.18)]",
        variant === "ghost" &&
          "border border-line-strong text-ink hover:border-ink-subtle hover:bg-bg-soft",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
