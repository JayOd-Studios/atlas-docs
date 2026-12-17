"use client";

import { useEffect, useState } from "react";
import { ThumbsDown, ThumbsUp } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

const STORAGE_KEY = "atlas-feedback";

function readAll() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
  } catch (error) {
    return {};
  }
}

export default function Helpful({ page }) {
  const [saved, setSaved] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const entry = readAll()[page];
    if (entry) setSaved(entry);
  }, [page]);

  function store(entry) {
    const all = readAll();
    all[page] = { ...entry, at: new Date().toISOString() };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    } catch (error) {
      // Storage can be unavailable in private mode; the toast still confirms.
    }
    setSaved(entry);
  }

  function voteYes() {
    store({ value: "yes" });
    setFormOpen(false);
    setMessage("");
    toast.success("Thanks for letting us know.");
  }

  function submitNo(event) {
    event.preventDefault();
    store({ value: "no", message: message.trim() });
    setFormOpen(false);
    toast.success("Feedback sent. Thank you.");
  }

  function reset() {
    setSaved(null);
    setFormOpen(false);
    setMessage("");
  }

  return (
    <section className="helpful" aria-label="Was this page helpful?">
      <div className="helpful-row">
        <p className="helpful-q">Was this page helpful?</p>
        {saved && !formOpen ? (
          <>
            <p className="helpful-thanks">
              {saved.value === "yes"
                ? "Thanks — you marked this page helpful."
                : "Thanks — you marked this page not helpful."}
            </p>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="helpful-change"
              onClick={reset}
            >
              Change answer
            </Button>
          </>
        ) : (
          <div className="helpful-actions">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="thumb"
              aria-pressed={saved?.value === "yes"}
              onClick={voteYes}
            >
              <ThumbsUp size={14} aria-hidden="true" />
              Yes
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="thumb"
              aria-expanded={formOpen}
              onClick={() => setFormOpen(true)}
            >
              <ThumbsDown size={14} aria-hidden="true" />
              No
            </Button>
          </div>
        )}
      </div>

      {formOpen ? (
        <form className="feedback-form" onSubmit={submitNo}>
          <label htmlFor={`feedback-${page}`}>What was missing or wrong?</label>
          <textarea
            id={`feedback-${page}`}
            className="feedback-input"
            rows={3}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Short feedback on this page"
          />
          <div className="feedback-actions">
            <Button type="submit" size="sm">
              Send feedback
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setFormOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      ) : null}
    </section>
  );
}
