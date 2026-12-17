"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { MotionConfig } from "motion/react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import DeployGuide from "./components/DeployGuide.jsx";
import ErrorsGuide from "./components/ErrorsGuide.jsx";
import InstallGuide from "./components/InstallGuide.jsx";
import { ScrollProgress, SidebarProgress } from "./components/ScrollChrome.jsx";
import { navGroups, order, pageFromHash, sectionPage, titles, topNav } from "./data.js";
import { usePrefersReducedMotion } from "./useReducedMotion.js";

export default function App() {
  const reduceMotion = usePrefersReducedMotion();
  const navToggleRef = useRef(null);
  const [page, setPage] = useState("deploy");
  const [query, setQuery] = useState("");
  const [navOpen, setNavOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [activeId, setActiveId] = useState("prerequisites");
  const [pendingSection, setPendingSection] = useState(null);
  const [inLocalGallery, setInLocalGallery] = useState(false);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");

    if (order.includes(hash)) {
      setPage(hash);
      return;
    }

    if (sectionPage[hash]) {
      setPage(sectionPage[hash]);
      setPendingSection(hash);
    }
  }, []);

  useEffect(() => {
    if (!pendingSection) return;

    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(pendingSection);
      if (target) target.scrollIntoView();
      setPendingSection(null);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pendingSection, page]);

  useEffect(() => {
    document.title = titles[page] || titles.deploy;
  }, [page]);

  useEffect(() => {
    setDark(document.documentElement.getAttribute("data-theme") === "dark");
    setInLocalGallery(
      !window.location.hostname.endsWith(".github.io") &&
      window.location.pathname.includes("/atlas-docs/")
    );
  }, []);

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#0a0e15" : "#ffffff");
  }, [dark]);

  useEffect(() => {
    document.body.classList.toggle("nav-open", navOpen);
    return () => document.body.classList.remove("nav-open");
  }, [navOpen]);

  useEffect(() => {
    if (!navOpen) return;

    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setNavOpen(false);
      navToggleRef.current?.focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [navOpen]);

  useEffect(() => {
    const onHashChange = () => {
      const next = pageFromHash();
      if (next) {
        setPendingSection(null);
        setPage(next);
        window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }

      const hash = window.location.hash.replace("#", "");
      if (sectionPage[hash]) {
        setPage(sectionPage[hash]);
        setPendingSection(hash);
      }
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const article = document.querySelector(`[data-article="${page}"]`);
    if (!article) return;

    const headings = Array.from(article.querySelectorAll("h2[id]"));
    if (headings.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      let current = headings[0].id;
      if (atBottom) {
        current = headings[headings.length - 1].id;
      } else {
        for (const heading of headings) {
          if (heading.getBoundingClientRect().top <= 96) current = heading.id;
        }
      }
      setActiveId(current);
    };
    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [page]);

  function navigateToPage(nextPage) {
    const next = order.includes(nextPage) ? nextPage : "deploy";
    setPendingSection(null);
    setPage(next);
    setNavOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });
    if (window.location.hash !== `#${next}`) {
      window.history.replaceState(null, "", `#${next}`);
    }
  }

  function handlePageLink(event, nextPage) {
    event.preventDefault();
    navigateToPage(nextPage);
  }

  function handleSectionLink(event, id) {
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start"
    });
    window.history.replaceState(null, "", `#${id}`);
  }

  function toggleTheme() {
    const next = document.documentElement.getAttribute("data-theme") !== "dark";
    setDark(next);
    if (next) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("atlas-theme", next ? "dark" : "light");
    } catch (error) {}
  }

  const term = query.trim().toLowerCase();
  const visibleLinks = (group) =>
    group.links.filter((link) => !term || link.label.toLowerCase().includes(term));
  const matches = navGroups.reduce(
    (total, group) => total + visibleLinks(group).length,
    0
  );

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <SidebarProgress />

      <a className="skip" href="#main">Skip to content</a>
      {inLocalGallery && (
        <a className="back-gallery" href="../index.html">
          <span aria-hidden="true">←</span> All samples
        </a>
      )}

      <header className="topbar">
        <Button
          ref={navToggleRef}
          className="nav-toggle focus-visible:ring-0"
          id="navToggle"
          type="button"
          variant="ghost"
          size="icon"
          aria-expanded={navOpen}
          aria-controls="sidebar"
          onClick={() => setNavOpen((open) => !open)}
        >
          <span className="bars" aria-hidden="true"></span>
          <span className="sr">{navOpen ? "Close docs navigation" : "Browse docs"}</span>
        </Button>

        <a className="brand" href="#deploy" onClick={(event) => handlePageLink(event, "deploy")}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19 12 5l8 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
          <span>Atlas</span>
          <span className="brand-tag">Docs</span>
        </a>

        <nav className="topnav" aria-label="Documentation">
          {topNav.map((link) => (
            <a
              key={link.label}
              href={`#${link.page}`}
              aria-current={page === link.page && link.primary ? "page" : undefined}
              data-page-link={link.page}
              onClick={(event) => handlePageLink(event, link.page)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="tools">
          <span className="version" title="Current version">v2.4</span>
          <Button
            className="icon-btn focus-visible:ring-0"
            id="themeBtn"
            type="button"
            variant="ghost"
            size="icon"
            aria-pressed={dark}
            onClick={toggleTheme}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="sun"><circle cx="12" cy="12" r="4.2" /><path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7" /></svg>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="moon"><path d="M20 14.4A8.2 8.2 0 0 1 9.6 4 8.4 8.4 0 1 0 20 14.4Z" /></svg>
            <span className="sr">{dark ? "Switch to light mode" : "Switch to dark mode"}</span>
          </Button>
          <a className="dash" href="#deploy" onClick={(event) => handlePageLink(event, "deploy")}>
            Dashboard <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <div className="shell">
        <aside className="sidebar" id="sidebar" aria-label="Docs navigation">
          <label className="search">
            <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="9" cy="9" r="5.2" /><path d="m13 13 4 4" /></svg>
            <span className="sr">Search documentation</span>
            <Input
              type="search"
              id="q"
              placeholder="Search docs"
              autoComplete="off"
              className="h-auto rounded-none px-0 py-0 shadow-none focus-visible:ring-0"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>

          <nav id="sideNav">
            {navGroups.map((group) => {
              const visible = visibleLinks(group);

              return (
                <Fragment key={group.label}>
                  <p className="group" hidden={visible.length === 0}>{group.label}</p>
                  {group.links.map((link) => {
                    const show = !term || link.label.toLowerCase().includes(term);

                    return (
                      <a
                        key={link.label}
                        href={`#${link.page}`}
                        data-page={link.page}
                        aria-current={page === link.page && link.primary ? "page" : undefined}
                        hidden={!show}
                        onClick={(event) => handlePageLink(event, link.page)}
                      >
                        {link.label}
                      </a>
                    );
                  })}
                </Fragment>
              );
            })}
          </nav>

          <p className="no-results" id="noResults" hidden={matches !== 0}>
            No pages match “<span id="noTerm">{query.trim()}</span>”.
          </p>

          <div className="side-foot">
            <p><span className="status-dot" aria-hidden="true"></span> All systems operational</p>
            <p className="small">Atlas CLI v2.4.1 · MIT</p>
          </div>
        </aside>

        <div className="scrim" id="scrim" hidden={!navOpen} onClick={() => setNavOpen(false)} />

        <main id="main">
          <DeployGuide
            hidden={page !== "deploy"}
            active={page === "deploy"}
            activeId={activeId}
            onSectionLink={handleSectionLink}
            onPageLink={handlePageLink}
          />
          <InstallGuide
            hidden={page !== "install"}
            active={page === "install"}
            activeId={activeId}
            onSectionLink={handleSectionLink}
            onPageLink={handlePageLink}
          />
          <ErrorsGuide
            hidden={page !== "errors"}
            active={page === "errors"}
            activeId={activeId}
            onSectionLink={handleSectionLink}
            onPageLink={handlePageLink}
          />

          <footer className="doc-foot">
            <p>Sample project — Atlas is fictional. A portfolio template by JayOd Studios.</p>
            <div>
              <a href="#errors" onClick={(event) => handlePageLink(event, "errors")}>Edit this page</a>
              <a href="#errors" onClick={(event) => handlePageLink(event, "errors")}>Report an issue</a>
            </div>
          </footer>
        </main>
      </div>
    </MotionConfig>
  );
}
