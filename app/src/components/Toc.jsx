"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "../useReducedMotion.js";

export default function Toc({ items, activeId, onNavigate }) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <aside className="toc" aria-label="On this page">
      <p className="toc-title">On this page</p>
      {items.map((item) => {
        const active = activeId === item.id;

        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={active ? "is-active" : ""}
            aria-current={active ? "location" : undefined}
            onClick={(event) => onNavigate(event, item.id)}
          >
            {active && (
              reduceMotion ? (
                <span className="toc-marker" aria-hidden="true" />
              ) : (
                <motion.span
                  layoutId="toc-active"
                  className="toc-marker"
                  aria-hidden="true"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              )
            )}
            <span className="toc-label">{item.label}</span>
          </a>
        );
      })}
    </aside>
  );
}
