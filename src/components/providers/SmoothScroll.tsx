"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { navVisibility, pageScrollY } from "@/lib/scroll";

function useScrollDirectionBridge(enabled: boolean) {
  const lastY = useRef(0);

  useLenis(({ scroll }) => {
    pageScrollY.set(scroll);

    if (!enabled) {
      navVisibility.set(1);
      return;
    }

    if (scroll < 72) {
      navVisibility.set(1);
    } else if (scroll > lastY.current + 8) {
      navVisibility.set(0);
    } else if (scroll < lastY.current - 8) {
      navVisibility.set(1);
    }

    lastY.current = scroll;
  });
}

function LenisScrollBridge({ enabled }: { enabled: boolean }) {
  useScrollDirectionBridge(enabled);
  return null;
}

function NativeScrollBridge({ enabled }: { enabled: boolean }) {
  const lastY = useRef(0);

  useEffect(() => {
    const sync = () => {
      const scroll = window.scrollY;
      pageScrollY.set(scroll);

      if (!enabled) {
        navVisibility.set(1);
        lastY.current = scroll;
        return;
      }

      if (scroll < 72) {
        navVisibility.set(1);
      } else if (scroll > lastY.current + 8) {
        navVisibility.set(0);
      } else if (scroll < lastY.current - 8) {
        navVisibility.set(1);
      }

      lastY.current = scroll;
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, [enabled]);

  return null;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [reduce, setReduce] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setReduce(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  const bridgeEnabled = mounted && !reduce;

  if (!mounted || reduce) {
    return (
      <>
        <NativeScrollBridge enabled={bridgeEnabled} />
        {children}
      </>
    );
  }

  return (
    <ReactLenis
      root
      options={{
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      }}
    >
      <LenisScrollBridge enabled={bridgeEnabled} />
      {children}
    </ReactLenis>
  );
}
