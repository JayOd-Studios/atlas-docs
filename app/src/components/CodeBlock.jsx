"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import {
  CopyButton,
  CopyButtonIcon
} from "@animate-ui/react/primitives/buttons/copy";

// `html` is highlighted by Shiki at build time (server component) and passed in
// as a string. `code` is the exact plain text that the copy button writes.
export default function CodeBlock({
  html,
  code,
  label = "shell",
  note,
  className = ""
}) {
  const [copied, setCopied] = useState(false);
  const firstLine = code.split("\n")[0].trim();
  const regionLabel = firstLine ? `${label} code: ${firstLine}` : `${label} code`;

  return (
    <figure className={`code-block ${className}`.trim()}>
      <figcaption className="code-head">
        <span className="code-lang">{label}</span>
        {note ? <span className="code-note">{note}</span> : null}
        <span className="code-tools">
          <CopyButton
            content={code}
            className="copy-btn"
            aria-label={copied ? "Copied" : `Copy ${label} code`}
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
        className="code-scroll"
        tabIndex={0}
        role="region"
        aria-label={regionLabel}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </figure>
  );
}
