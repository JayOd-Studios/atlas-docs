"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger
} from "@/components/ui/collapsible";
import { scrollToId } from "../navigation.js";

function useActiveHeading(items) {
  const ids = items.map((item) => item.id).join(",");
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const list = ids
      .split(",")
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!list.length) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      let current = list[0].id;
      if (atBottom) {
        current = list[list.length - 1].id;
      } else {
        for (const heading of list) {
          if (heading.getBoundingClientRect().top <= 112) current = heading.id;
        }
      }
      setActive((previous) => (previous === current ? previous : current));
    };
    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [ids]);

  return [active, setActive];
}

function TocLinks({ items, active, onNavigate }) {
  return (
    <ol className="toc-list">
      {items.map((item) => (
        <li
          key={item.id}
          className={item.depth === 3 ? "toc-item toc-sub" : "toc-item"}
        >
          <a
            href={`#${item.id}`}
            className={active === item.id ? "toc-link is-active" : "toc-link"}
            aria-current={active === item.id ? "location" : undefined}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(item.id);
            }}
          >
            {item.label}
          </a>
        </li>
      ))}
    </ol>
  );
}

export function TocRail({ items }) {
  const [active, setActive] = useActiveHeading(items);
  const go = useCallback(
    (id) => {
      scrollToId(id, { focus: true });
      setActive(id);
    },
    [setActive]
  );

  return (
    <nav className="toc-rail-nav" aria-label="On this page">
      <p className="toc-title">On this page</p>
      <TocLinks items={items} active={active} onNavigate={go} />
    </nav>
  );
}

export function TocMobile({ items }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useActiveHeading(items);
  const rootRef = useRef(null);
  const go = useCallback(
    (id) => {
      setOpen(false);
      scrollToId(id, { focus: true });
      setActive(id);
    },
    [setActive]
  );

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <Collapsible
      ref={rootRef}
      open={open}
      onOpenChange={setOpen}
      className="toc-mobile"
    >
      <CollapsibleTrigger className="toc-mobile-trigger">
        <span className="toc-title">On this page</span>
        <ChevronDown size={15} aria-hidden="true" className="toc-mobile-chevron" />
      </CollapsibleTrigger>
      <CollapsibleContent className="toc-mobile-panel">
        <TocLinks items={items} active={active} onNavigate={go} />
      </CollapsibleContent>
    </Collapsible>
  );
}
