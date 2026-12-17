"use client";

import { useEffect, useRef, useState } from "react";

export default function TableWrap({ label, active = true, children }) {
  const ref = useRef(null);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || !active) return;

    const sync = () => {
      setScrollable(node.scrollWidth > node.clientWidth + 1);
    };

    sync();
    window.addEventListener("resize", sync);
    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(sync) : null;
    observer?.observe(node);

    return () => {
      window.removeEventListener("resize", sync);
      observer?.disconnect();
    };
  }, [active]);

  return (
    <div
      ref={ref}
      className="table-wrap"
      role="region"
      aria-label={`${label} table`}
      tabIndex={scrollable ? 0 : undefined}
    >
      {children}
    </div>
  );
}
