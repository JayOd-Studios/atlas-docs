"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Dialog as DialogPrimitive } from "radix-ui";
import {
  FileText,
  Flag as FlagIcon,
  Globe2,
  Hash,
  Terminal,
  TriangleAlert
} from "lucide-react";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList
} from "@/components/ui/command";
import {
  Dialog,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle
} from "@/components/ui/dialog";
import searchIndex from "../generated/search-index.json";
import { PAGES, SUGGESTED_PAGES, getPage } from "../data.mjs";
import { scrollToId, splitHref, stripBase } from "../navigation.js";

const GROUP_ORDER = ["Getting started", "Guides", "Reference", "Errors"];
const TYPE_ORDER = {
  page: 0,
  heading: 1,
  flag: 2,
  command: 3,
  region: 4,
  error: 5,
  exit: 6
};
const TYPE_LABEL = {
  page: "Page",
  heading: "Heading",
  flag: "Flag",
  command: "Command",
  region: "Region",
  error: "Error",
  exit: "Exit code"
};

function TypeIcon({ type }) {
  const Icon =
    type === "page"
      ? FileText
      : type === "flag"
        ? FlagIcon
        : type === "command"
          ? Terminal
          : type === "region"
            ? Globe2
            : type === "error"
              ? TriangleAlert
              : Hash;
  return <Icon size={15} strokeWidth={1.8} aria-hidden="true" />;
}

function readRecentPages() {
  try {
    const list = JSON.parse(localStorage.getItem("atlas-recent") || "[]");
    if (!Array.isArray(list)) return [];
    return list
      .map((route) => PAGES.find((page) => page.route === route))
      .filter(Boolean);
  } catch (error) {
    return [];
  }
}

function PageItem({ page, kind, onSelect }) {
  return (
    <CommandItem
      value={`${kind} ${page.title} ${page.slug}`}
      onSelect={() => onSelect(page.route)}
      className="search-item"
    >
      <span className="search-item-icon">
        <FileText size={15} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="search-item-main">
        <span className="search-item-title">{page.title}</span>
        <span className="search-item-context">{page.group}</span>
      </span>
      <span className="search-item-type">{kind === "recent" ? "Recent" : "Page"}</span>
    </CommandItem>
  );
}

export default function SearchDialog({ open, onOpenChange }) {
  const router = useRouter();
  const pathname = usePathname();
  const currentRoute = stripBase(pathname);
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState([]);
  const trimmed = query.trim();

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setRecent(readRecentPages());
  }, [open]);

  // Cmd/Ctrl+K toggles search; "/" opens it when the reader is not typing.
  useEffect(() => {
    function onKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
        return;
      }
      if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const target = event.target;
        const typing =
          target instanceof HTMLElement &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.tagName === "SELECT" ||
            target.isContentEditable);
        if (!typing && !open) {
          event.preventDefault();
          onOpenChange(true);
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const grouped = useMemo(() => {
    const map = new Map();
    for (const entry of searchIndex.entries) {
      if (!map.has(entry.group)) map.set(entry.group, []);
      map.get(entry.group).push(entry);
    }
    return GROUP_ORDER.filter((group) => map.has(group)).map((group) => ({
      name: group,
      items: map
        .get(group)
        .slice()
        .sort((a, b) => (TYPE_ORDER[a.type] ?? 99) - (TYPE_ORDER[b.type] ?? 99))
    }));
  }, []);

  const suggested = SUGGESTED_PAGES.map((slug) => getPage(slug)).filter(Boolean);

  function go(href) {
    onOpenChange(false);
    const { path, hash } = splitHref(href);
    if (path === currentRoute) {
      if (hash) {
        scrollToId(hash);
      } else {
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        window.history.replaceState(null, "", path);
      }
      return;
    }
    router.push(href);
  }

  const overlayMotion = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.1 } }
    : { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.14 } };

  const dialogMotion = reduce
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.12 }
      }
    : {
        initial: { opacity: 0, scale: 0.97, y: -6 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.98, y: -4 },
        transition: { duration: 0.16, ease: [0.2, 0, 0, 1] }
      };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open ? (
          <DialogPortal forceMount>
            <DialogOverlay asChild forceMount>
              <motion.div className="search-overlay" {...overlayMotion} />
            </DialogOverlay>
            <DialogPrimitive.Content asChild forceMount>
              <motion.div className="search-dialog" {...dialogMotion}>
                <DialogTitle className="sr-only">Search Atlas Docs</DialogTitle>
                <DialogDescription className="sr-only">
                  Search pages, headings, flags and commands. Use the arrow keys
                  to move through results and Enter to open one.
                </DialogDescription>

                <Command shouldFilter loop className="search-command">
                  <CommandInput
                    value={query}
                    onValueChange={setQuery}
                    placeholder="Search pages, flags, commands…"
                    className="search-input"
                    aria-label="Search documentation"
                    autoFocus
                  />
                  <CommandList className="search-list">
                    {trimmed === "" ? (
                      <>
                        {recent.length > 0 ? (
                          <CommandGroup heading="Recent">
                            {recent.map((page) => (
                              <PageItem
                                key={`recent-${page.slug}`}
                                page={page}
                                kind="recent"
                                onSelect={go}
                              />
                            ))}
                          </CommandGroup>
                        ) : null}
                        <CommandGroup heading="Suggested pages">
                          {suggested.map((page) => (
                            <PageItem
                              key={`suggested-${page.slug}`}
                              page={page}
                              kind="suggested"
                              onSelect={go}
                            />
                          ))}
                        </CommandGroup>
                      </>
                    ) : (
                      <>
                        {grouped.map((group) => (
                          <CommandGroup key={group.name} heading={group.name}>
                            {group.items.map((entry) => (
                              <CommandItem
                                key={entry.id}
                                value={`${entry.title} ${entry.context} ${entry.keywords || ""}`}
                                onSelect={() => go(entry.href)}
                                className="search-item"
                              >
                                <span className="search-item-icon">
                                  <TypeIcon type={entry.type} />
                                </span>
                                <span className="search-item-main">
                                  <span
                                    className={
                                      entry.type === "command"
                                        ? "search-item-title search-item-code"
                                        : "search-item-title"
                                    }
                                  >
                                    {entry.title}
                                  </span>
                                  <span className="search-item-context">{entry.context}</span>
                                </span>
                                <span className="search-item-type">
                                  {TYPE_LABEL[entry.type]}
                                </span>
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        ))}
                        <CommandEmpty className="search-empty">
                          <p className="search-empty-title">
                            No results for “{trimmed}”.
                          </p>
                          <p className="search-empty-text">
                            Try a flag like <code>--dry-run</code>, a command, or one
                            of these pages:
                          </p>
                          <div className="search-empty-links">
                            {suggested.map((page) => (
                              <button
                                key={page.slug}
                                type="button"
                                className="search-empty-link"
                                onClick={() => go(page.route)}
                              >
                                {page.title}
                              </button>
                            ))}
                          </div>
                        </CommandEmpty>
                      </>
                    )}
                  </CommandList>
                </Command>

                <div className="search-foot" aria-hidden="true">
                  <span>
                    <kbd>↑</kbd>
                    <kbd>↓</kbd> navigate
                  </span>
                  <span>
                    <kbd>↵</kbd> open
                  </span>
                  <span>
                    <kbd>esc</kbd> close
                  </span>
                </div>
              </motion.div>
            </DialogPrimitive.Content>
          </DialogPortal>
        ) : null}
      </AnimatePresence>
    </Dialog>
  );
}
