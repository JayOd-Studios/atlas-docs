"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import {
  CopyButton,
  CopyButtonIcon
} from "@animate-ui/react/primitives/buttons/copy";

import { cn } from "@/lib/utils";

// Adapted from Magic UI's CodeComparison: both panes are highlighted by Shiki
// at build time and passed in as HTML, so no highlighter ships to the browser.
// The decorative hover/diff motion is removed; each pane keeps a copy button.
function ComparePane({ label, caption, html, code }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="compare-pane">
      <div className="code-head">
        <span className="code-lang">output</span>
        <span className="compare-label">{label}</span>
        <span className="code-tools">
          <CopyButton
            content={code}
            className="copy-btn"
            aria-label={copied ? "Copied" : `Copy output: ${label}`}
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
            {copied ? "Output copied to clipboard" : ""}
          </span>
        </span>
      </div>
      <div
        className="code-scroll"
        tabIndex={0}
        role="region"
        aria-label={`${label} output`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {caption ? <p className="compare-caption">{caption}</p> : null}
    </div>
  );
}

export function CodeComparison({
  beforeHtml,
  afterHtml,
  beforeCode,
  afterCode,
  beforeLabel = "With --dry-run",
  afterLabel = "Without --dry-run",
  beforeCaption,
  afterCaption,
  className
}) {
  return (
    <figure className={cn("compare", className)}>
      <div className="compare-grid">
        <ComparePane
          label={beforeLabel}
          caption={beforeCaption}
          html={beforeHtml}
          code={beforeCode}
        />
        <ComparePane
          label={afterLabel}
          caption={afterCaption}
          html={afterHtml}
          code={afterCode}
        />
      </div>
      <figcaption className="compare-foot">
        Output of the same deploy with and without <code>--dry-run</code>. A
        dry run prints the change set and exits; the real deploy ships the build
        and moves traffic.
      </figcaption>
    </figure>
  );
}
