"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { usePrefersReducedMotion } from "../useReducedMotion.js";

import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export default function CodeBlock({ children, lang = "shell", tabs, className = "" }) {
  const rootRef = useRef(null);
  const timerRef = useRef(null);
  const reduceMotion = usePrefersReducedMotion();
  const inView = useInView(rootRef, { once: true, margin: "-8% 0px -8% 0px" });
  const [copied, setCopied] = useState("Copy");
  const [activeTab, setActiveTab] = useState(tabs?.[0]?.value ?? "");
  const revealed = reduceMotion || inView;

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  function handleCopy() {
    const text = rootRef.current?.querySelector("pre code")?.textContent ?? "";

    const done = (label) => {
      setCopied(label);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied("Copy"), 1800);
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(
        () => done("Copied"),
        () => done("Select it")
      );
    } else {
      done("Select it");
    }
  }

  const copyButton = (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className={cn("copy h-auto focus-visible:ring-0", copied !== "Copy" && "done")}
      data-copy
      onClick={handleCopy}
    >
      {copied}
    </Button>
  );

  const block = (
    <div
      ref={rootRef}
      className={cn(
        "code",
        tabs && "tabs",
        "clip-reveal",
        revealed && "is-in",
        className
      )}
      data-code
    >
      <div className="code-head">
        {tabs ? (
          <TabsList className="tab-row h-auto w-auto rounded-none bg-transparent p-0">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                data-lang={tab.value}
                className="tab h-auto flex-none focus-visible:ring-0"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        ) : (
          <span className="code-lang">{lang}</span>
        )}
        {copyButton}
      </div>

      {tabs ? (
        tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} data-panel={tab.value}>
            <pre tabIndex={0} aria-label={`${tab.label} command`}><code>{tab.code}</code></pre>
          </TabsContent>
        ))
      ) : (
        <pre tabIndex={0} aria-label="Code sample"><code>{children}</code></pre>
      )}
    </div>
  );

  if (!tabs) return block;

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="contents">
      {block}
    </Tabs>
  );
}
