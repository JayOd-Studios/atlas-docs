"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import {
  CopyButton,
  CopyButtonIcon
} from "@animate-ui/react/primitives/buttons/copy";

import { Terminal, TypingAnimation } from "@/components/ui/terminal";
import { prefersReducedMotion } from "../navigation.js";

// Deploy output in the Magic UI Terminal. It types once when scrolled into
// view, then swaps to a plain, selectable <pre>. Reduced-motion readers (and
// no-JS readers) get the static output straight away. The command itself lives
// in its own code block above, so its copy button is never blocked.
export default function DeployTerminal({ lines }) {
  const figureRef = useRef(null);
  const [phase, setPhase] = useState("done");
  const [copied, setCopied] = useState(false);
  const output = lines.join("\n");

  useLayoutEffect(() => {
    if (prefersReducedMotion()) {
      setPhase("done");
      return;
    }
    const node = figureRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setPhase("done");
      return;
    }
    const rect = node.getBoundingClientRect();
    const onScreen = rect.top < window.innerHeight * 0.85 && rect.bottom > 80;
    if (onScreen) {
      setPhase("typing");
      return;
    }
    setPhase("idle");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          setPhase("typing");
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={figureRef} className="code-block terminal-block" data-phase={phase}>
      <figcaption className="code-head">
        <span className="code-lang">output</span>
        <span className="code-note">expected output</span>
        <span className="code-tools">
          <CopyButton
            content={output}
            className="copy-btn"
            aria-label={copied ? "Copied" : "Copy output"}
            title={copied ? "Copied" : "Copy output"}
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
      </figcaption>

      {phase === "done" ? (
        <pre
          className="terminal-pre terminal-static"
          tabIndex={0}
          role="region"
          aria-label="Expected deploy output"
        >
          <code>{output}</code>
        </pre>
      ) : phase === "typing" ? (
        <>
          <div aria-hidden="true">
            <Terminal
              sequence
              startOnView={false}
              onComplete={() => setPhase("done")}
            >
              {lines.map((line, index) => (
                <TypingAnimation
                  key={index}
                  duration={line.length > 44 ? 10 : 12}
                  className="terminal-line"
                >
                  {line}
                </TypingAnimation>
              ))}
            </Terminal>
          </div>
          <span className="sr-only">{output}</span>
        </>
      ) : (
        <div
          className="terminal-pending"
          aria-hidden="true"
          style={{ "--terminal-lines": lines.length }}
        >
          <span className="sr-only">{output}</span>
        </div>
      )}
    </figure>
  );
}
