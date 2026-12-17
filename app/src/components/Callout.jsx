import { CheckCircle2, Info } from "lucide-react";

// Note/success callouts. Colour is never the only signal: each callout carries
// an icon and a visible text label ("Note" or "Done").
export default function Callout({ tone = "note", title, children }) {
  const success = tone === "success";
  const Icon = success ? CheckCircle2 : Info;

  return (
    <aside className={`callout callout-${tone}`} role="note" aria-label={title}>
      <p className="callout-head">
        <Icon size={16} strokeWidth={2} aria-hidden="true" />
        <span className="callout-label">{success ? "Done" : "Note"}</span>
        {title ? <span className="callout-title">{title}</span> : null}
      </p>
      <div className="callout-body">{children}</div>
    </aside>
  );
}
