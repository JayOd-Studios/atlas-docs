import Link from "next/link";

export const metadata = {
  title: "Page not found — Atlas Docs"
};

export default function NotFound() {
  return (
    <div className="doc-page not-found">
      <p className="crumbs">404</p>
      <h1 className="doc-title">Page not found</h1>
      <p className="lede">
        That page does not exist in Atlas Docs. Try the deploy guide or search
        with <kbd>⌘K</kbd>.
      </p>
      <p>
        <Link href="/">Go to Deploy your first app</Link>
      </p>
    </div>
  );
}
