"use client";

import { useId, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  CopyButton,
  CopyButtonIcon
} from "@animate-ui/react/primitives/buttons/copy";

import { cn } from "@/lib/utils";

// Adapted from Magic UI's ScriptCopyBtn. Instead of loading Shiki on the client
// it receives build-time highlighted HTML for each package manager, and copy
// feedback comes from the Animate UI CopyButton.
export function ScriptCopyBtn({ items, className }) {
  const uid = useId();
  const [activeId, setActiveId] = useState(items[0].id);
  const [copied, setCopied] = useState(false);
  const tabRefs = useRef([]);
  const reduce = useReducedMotion();
  const active = items.find((item) => item.id === activeId) || items[0];

  function handleTabKey(event, index) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + items.length) % items.length;
    setActiveId(items[nextIndex].id);
    setCopied(false);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <figure className={cn("code-block script-copy", className)}>
      <figcaption className="code-head code-head-tabs">
        <div className="code-tabs" role="tablist" aria-label="Package manager">
          {items.map((item, index) => {
            const selected = item.id === active.id;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`pm-tab-${uid}-${item.id}`}
                aria-selected={selected}
                aria-controls={`pm-panel-${uid}`}
                tabIndex={selected ? 0 : -1}
                className={cn("code-tab", selected && "is-active")}
                onClick={() => {
                  setActiveId(item.id);
                  setCopied(false);
                }}
                onKeyDown={(event) => handleTabKey(event, index)}
              >
                {item.label}
                {selected ? (
                  <motion.span
                    layoutId={reduce ? undefined : `script-copy-underline-${uid}`}
                    className="code-tab-underline"
                    aria-hidden="true"
                    transition={{ duration: 0.16, ease: "easeOut" }}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
        <span className="code-lang">shell</span>
        <span className="code-tools">
          <CopyButton
            content={active.command}
            className="copy-btn"
            aria-label={copied ? "Copied" : `Copy ${active.label} command`}
            title={copied ? "Copied" : "Copy"}
            delay={1800}
            hoverScale={1}
            tapScale={0.96}
            onCopiedChange={(value) => setCopied(Boolean(value))}
          >
            <CopyButtonIcon
              icon={<Copy size={15} strokeWidth={1.8} aria-hidden="true" />}
              copiedIcon={<Check size={15} strokeWidth={2} aria-hidden="true" />}
            />
          </CopyButton>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? "Copied to clipboard" : ""}
          </span>
        </span>
      </figcaption>
      <div
        id={`pm-panel-${uid}`}
        role="tabpanel"
        aria-labelledby={`pm-tab-${uid}-${active.id}`}
        className="code-scroll"
        tabIndex={0}
        dangerouslySetInnerHTML={{ __html: active.html }}
      />
    </figure>
  );
}
