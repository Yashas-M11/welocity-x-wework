"use client";

import { useMotionValueEvent } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { pageScrollY } from "@/lib/scroll";

export function ProgressBar() {
  const [scale, setScale] = useState(0);

  const sync = useCallback((scroll: number) => {
    const max =
      document.documentElement.scrollHeight - window.innerHeight;
    setScale(max > 0 ? scroll / max : 0);
  }, []);

  useMotionValueEvent(pageScrollY, "change", sync);

  useEffect(() => {
    sync(pageScrollY.get());
  }, [sync]);

  return (
    <div
      className="progress-bar"
      aria-hidden="true"
      style={{ transform: `scaleX(${scale})` }}
    />
  );
}
