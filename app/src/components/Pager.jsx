import Link from "next/link";

export default function Pager({ prev, next }) {
  return (
    <nav className="pager" aria-label="Previous and next pages">
      {prev ? (
        <Link href={prev.route} className="pager-link pager-prev" rel="prev">
          <span className="pager-dir">
            <span aria-hidden="true">←</span> Previous
          </span>
          <span className="pager-title">{prev.title}</span>
        </Link>
      ) : (
        <span className="pager-empty" aria-hidden="true" />
      )}
      {next ? (
        <Link href={next.route} className="pager-link pager-next" rel="next">
          <span className="pager-dir">
            Next <span aria-hidden="true">→</span>
          </span>
          <span className="pager-title">{next.title}</span>
        </Link>
      ) : (
        <span className="pager-empty" aria-hidden="true" />
      )}
    </nav>
  );
}
