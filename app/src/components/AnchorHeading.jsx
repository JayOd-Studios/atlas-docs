"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Link as LinkIcon } from "lucide-react";

import { copyText, pageUrlFor, setHash } from "../navigation.js";

// Every heading gets a hover/focus anchor that copies the full deep link.
export default function AnchorHeading({
  as: Tag = "h2",
  id,
  children,
  className = "",
  label
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const text = label || (typeof children === "string" ? children : id);

  async function handleClick(event) {
    event.preventDefault();
    const ok = await copyText(pageUrlFor(id));
    setHash(id);
    if (ok) {
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <Tag id={id} className={`doc-heading ${className}`.trim()}>
      <span className="doc-heading-text">{children}</span>
      <a
        href={`#${id}`}
        className="heading-anchor"
        onClick={handleClick}
        aria-label={`Copy link to ${text}`}
        title="Copy link"
      >
        {copied ? (
          <Check size={15} strokeWidth={2} aria-hidden="true" />
        ) : (
          <LinkIcon size={15} strokeWidth={1.8} aria-hidden="true" />
        )}
      </a>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </Tag>
  );
}
