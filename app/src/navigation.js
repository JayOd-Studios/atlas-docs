export const BASE_PATH = "/atlas-docs";
export const HEADING_OFFSET = 84;

// Strip the static-export base path and normalise to a trailing slash so
// routes can be compared no matter what usePathname() returns.
export function stripBase(pathname) {
  if (!pathname) return "/";
  let path = pathname;
  if (path === BASE_PATH) path = "/";
  else if (path.startsWith(`${BASE_PATH}/`)) path = path.slice(BASE_PATH.length);
  if (!path.startsWith("/")) path = `/${path}`;
  if (!path.endsWith("/")) path = `${path}/`;
  return path;
}

export function splitHref(href) {
  const index = href.indexOf("#");
  const rawPath = index === -1 ? href : href.slice(0, index) || "/";
  const hash = index === -1 ? "" : href.slice(index + 1);
  return { path: rawPath.endsWith("/") ? rawPath : `${rawPath}/`, hash };
}

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function setHash(id) {
  const url = id ? `#${id}` : `${window.location.pathname}${window.location.search}`;
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event("atlas:hashchange"));
}

export function copyText(text) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text) {
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch (error) {
    return false;
  }
}

// Smooth-scroll to an element id with the fixed topbar offset. Used by the
// table of contents, search results, sidebar anchors and heading anchors.
export function scrollToId(id, { updateHash = true, focus = false } = {}) {
  const el = document.getElementById(id);
  if (!el) return false;
  const top = Math.max(
    0,
    el.getBoundingClientRect().top + window.scrollY - HEADING_OFFSET
  );
  window.scrollTo({
    top,
    behavior: prefersReducedMotion() ? "auto" : "smooth"
  });
  if (updateHash) setHash(id);
  if (focus) {
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }
  return true;
}

export function pageUrlFor(id) {
  return `${window.location.origin}${window.location.pathname}#${id}`;
}
