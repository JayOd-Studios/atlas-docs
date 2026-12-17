"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MotionConfig } from "motion/react";
import {
  ScrollProgress,
  ScrollProgressProvider
} from "@animate-ui/react/primitives/scroll-progress";
import { Moon, PanelLeft, Search, Sun } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarProvider,
  useSidebar
} from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/sonner";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from "@/components/ui/tooltip";
import { SITE } from "../data.mjs";
import { scrollToId, stripBase } from "../navigation.js";
import SearchDialog from "./SearchDialog.jsx";
import SidebarNav from "./SidebarNav.jsx";

const THEME_KEY = "atlas-theme";

function applyTheme(theme, persist) {
  const root = document.documentElement;
  if (theme === "dark") {
    root.setAttribute("data-theme", "dark");
    root.classList.add("dark");
  } else {
    root.removeAttribute("data-theme");
    root.classList.remove("dark");
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#0a0e15" : "#ffffff");
  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      // Private mode: the choice applies for this page view only.
    }
  }
}

function Topbar({ theme, onToggleTheme, onOpenSearch }) {
  const { setOpenMobile } = useSidebar();
  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <header className="topbar">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="docs-menu-btn"
        aria-label="Open docs navigation"
        onClick={() => setOpenMobile(true)}
      >
        <PanelLeft size={18} strokeWidth={1.8} aria-hidden="true" />
      </Button>

      <Link className="brand" href="/" aria-label="Atlas Docs">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M4 19 12 5l8 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
        <span className="brand-name">Atlas</span>{" "}
        <span className="brand-tag">Docs</span>
      </Link>

      <div className="topbar-tools">
        <button
          type="button"
          className="search-trigger"
          onClick={onOpenSearch}
          aria-label="Search docs ⌘K"
          aria-keyshortcuts="Meta+K Control+K"
          title="Search docs (⌘K or /)"
        >
          <Search size={15} strokeWidth={1.9} aria-hidden="true" />
          <span className="search-trigger-text">Search docs</span>
          <kbd className="search-kbd" aria-hidden="true">
            ⌘K
          </kbd>
        </button>

        <Badge variant="outline" className="version-badge">
          v{SITE.version}
        </Badge>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={theme === "dark"}
            >
              {theme === "dark" ? (
                <Sun size={17} strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Moon size={17} strokeWidth={1.8} aria-hidden="true" />
              )}
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">Switch to {nextTheme} mode</TooltipContent>
        </Tooltip>
      </div>
    </header>
  );
}

export default function DocsShell({ children }) {
  const pathname = usePathname();
  const route = stripBase(pathname);
  const [theme, setTheme] = useState("light");
  const [searchOpen, setSearchOpen] = useState(false);
  const [inLocalGallery, setInLocalGallery] = useState(false);

  useEffect(() => {
    const initial =
      document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    setTheme(initial);
    setInLocalGallery(
      !window.location.hostname.endsWith(".github.io") &&
        window.location.pathname.includes(`${SITE.basePath}/`)
    );

    // Follow system preference changes until the reader picks a theme.
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event) => {
      let saved = null;
      try {
        saved = localStorage.getItem(THEME_KEY);
      } catch (error) {}
      if (saved) return;
      const next = event.matches ? "dark" : "light";
      applyTheme(next, false);
      setTheme(next);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("atlas-recent") || "[]");
      const list = Array.isArray(stored) ? stored : [];
      const next = [route, ...list.filter((item) => item !== route)].slice(0, 4);
      localStorage.setItem("atlas-recent", JSON.stringify(next));
    } catch (error) {}

    const id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    if (id) {
      const frame = window.requestAnimationFrame(() =>
        scrollToId(id, { updateHash: false })
      );
      return () => window.cancelAnimationFrame(frame);
    }
  }, [route]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    applyTheme(next, true);
    setTheme(next);
  }

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressProvider global>
        <ScrollProgress className="doc-progress" mode="scaleX" aria-hidden="true" />
        <a className="skip" href="#main">
          Skip to content
        </a>

        <TooltipProvider delayDuration={250}>
          <SidebarProvider className="docs-shell" style={{ "--sidebar-width": "272px" }}>
            <Topbar
              theme={theme}
              onToggleTheme={toggleTheme}
              onOpenSearch={() => setSearchOpen(true)}
            />

            <Sidebar className="docs-sidebar">
              <SidebarContent className="docs-sidebar-content">
                <SidebarNav />
              </SidebarContent>
            </Sidebar>

            <div className="docs-column">
              <main id="main" tabIndex={-1}>
                {children}
              </main>
            </div>
          </SidebarProvider>
        </TooltipProvider>

        <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
        <Toaster theme={theme} position="bottom-right" />

        {inLocalGallery ? (
          <footer className="back-gallery-wrap" aria-label="Sample gallery">
            <a className="back-gallery" href="/index.html">
              <span aria-hidden="true">←</span> All samples
            </a>
          </footer>
        ) : null}
      </ScrollProgressProvider>
    </MotionConfig>
  );
}
