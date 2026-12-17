"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, X } from "lucide-react";
import {
  Root as Collapsible,
  CollapsibleContent,
  CollapsibleTrigger
} from "@animate-ui/react/primitives/radix-ui/collapsible";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useSidebar } from "@/components/ui/sidebar";
import { NAV_GROUPS, PAGES, SITE } from "../data.mjs";
import { scrollToId, splitHref, stripBase } from "../navigation.js";

const STORAGE_KEY = "atlas-nav-open";

export default function SidebarNav() {
  const pathname = usePathname();
  const route = stripBase(pathname);
  const currentPage = PAGES.find((page) => page.route === route);
  const activeGroupId = currentPage?.groupId ?? NAV_GROUPS[0].id;
  const { isMobile, setOpenMobile } = useSidebar();

  const [hash, setHash] = useState("");
  const [openMap, setOpenMap] = useState(() =>
    Object.fromEntries(
      NAV_GROUPS.map((group) => [group.id, group.id === activeGroupId])
    )
  );

  // Read the remembered group state after mount; the current section stays
  // expanded by default for first-time readers.
  useEffect(() => {
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
    } catch (error) {}
    setOpenMap(
      Object.fromEntries(
        NAV_GROUPS.map((group) => [
          group.id,
          typeof saved[group.id] === "boolean"
            ? saved[group.id]
            : group.id === activeGroupId
        ])
      )
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Expand the section of the page the reader moved to.
  useEffect(() => {
    setOpenMap((previous) =>
      previous[activeGroupId] ? previous : { ...previous, [activeGroupId]: true }
    );
  }, [activeGroupId]);

  useEffect(() => {
    const sync = () => setHash(window.location.hash.replace(/^#/, ""));
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("atlas:hashchange", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("atlas:hashchange", sync);
    };
  }, []);

  function setGroup(id, open) {
    setOpenMap((previous) => {
      const next = { ...previous, [id]: open };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (error) {}
      return next;
    });
  }

  function isAnchorActive(item) {
    const { path, hash: target } = splitHref(item.href);
    return Boolean(target) && path === route && target === hash;
  }

  const hasActiveAnchor = NAV_GROUPS.some((group) =>
    group.items.some(isAnchorActive)
  );

  function isPageActive(item) {
    const { path, hash: target } = splitHref(item.href);
    return !target && path === route && !hasActiveAnchor;
  }

  function handleItemClick(event, item) {
    if (isMobile) setOpenMobile(false);
    const { path, hash: target } = splitHref(item.href);
    if (target && path === route) {
      event.preventDefault();
      scrollToId(target);
    }
  }

  return (
    <ScrollArea className="sidebar-scroll">
      <aside className="sidebar-aside" aria-label="Documentation">
      <div className="sidebar-pad">
        {isMobile ? (
          <div className="sidebar-mobile-head">
            <span className="sidebar-mobile-title">Atlas Docs</span>
            <button
              type="button"
              className="sidebar-close"
              onClick={() => setOpenMobile(false)}
              aria-label="Close docs navigation"
            >
              <X size={17} aria-hidden="true" />
            </button>
          </div>
        ) : null}

        <nav className="side-nav" aria-label="Documentation">
          {NAV_GROUPS.map((group) => {
            const open = Boolean(openMap[group.id]);
            return (
              <Collapsible
                key={group.id}
                open={open}
                onOpenChange={(value) => setGroup(group.id, value)}
                className="nav-group"
              >
                <CollapsibleTrigger asChild>
                  <button type="button" className="nav-group-btn">
                    <span>{group.label}</span>
                    <ChevronDown size={14} className="nav-chevron" aria-hidden="true" />
                  </button>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <ul className="nav-list">
                    {group.items.map((item) => {
                      const active = isPageActive(item);
                      const location = isAnchorActive(item);
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className={`nav-link${active ? " is-active" : ""}${
                              location ? " is-location" : ""
                            }`}
                            aria-current={
                              active ? "page" : location ? "location" : undefined
                            }
                            onClick={(event) => handleItemClick(event, item)}
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </CollapsibleContent>
              </Collapsible>
            );
          })}
        </nav>

        <div className="side-foot">
          <Separator className="side-sep" />
          <p className="side-foot-main">Atlas CLI v{SITE.version}</p>
          <p className="side-foot-sub">Sample docs · fictional product</p>
        </div>
      </div>
      </aside>
    </ScrollArea>
  );
}
