"use client";

import { motionValue } from "framer-motion";

/** Synced from Lenis (or native scroll when reduced motion). */
export const pageScrollY = motionValue(0);

/** 1 = visible, 0 = hidden (scroll-down hide). */
export const navVisibility = motionValue(1);
