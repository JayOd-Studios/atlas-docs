"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { usePrefersReducedMotion } from "../useReducedMotion.js";

export default function DocHeading({ id, children }) {
  const ref = useRef(null);
  const reduceMotion = usePrefersReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });

  return (
    <h2
      ref={ref}
      id={id}
      className={`doc-h2${reduceMotion || inView ? " is-in" : ""}`}
    >
      {children}
    </h2>
  );
}
