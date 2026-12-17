"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { usePrefersReducedMotion } from "../useReducedMotion.js";

export function ScrollProgress() {
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="doc-progress"
      aria-hidden="true"
      style={{ scaleX: reduceMotion ? scrollYProgress : smooth }}
    />
  );
}

export function SidebarProgress() {
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001
  });

  return (
    <div className="sidebar-rail" aria-hidden="true">
      <motion.span
        style={{ scaleY: reduceMotion ? scrollYProgress : smooth }}
      />
    </div>
  );
}
