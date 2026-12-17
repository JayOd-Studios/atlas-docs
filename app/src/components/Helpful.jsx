"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

export default function Helpful() {
  const [vote, setVote] = useState(null);
  const [thanks, setThanks] = useState("");

  function choose(value) {
    setVote(value);
    setThanks(
      value === "yes"
        ? "Thank you — noted."
        : "Thank you. In a live site this would open a short feedback box."
    );
  }

  return (
    <div className="helpful" role="group" aria-label="Was this page helpful?">
      <p>Was this page helpful?</p>
      <div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="thumb h-auto focus-visible:ring-0"
          data-helpful="yes"
          aria-pressed={vote === "yes"}
          onClick={() => choose("yes")}
        >
          Yes
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="thumb h-auto focus-visible:ring-0"
          data-helpful="no"
          aria-pressed={vote === "no"}
          onClick={() => choose("no")}
        >
          No
        </Button>
      </div>
      <p className="thanks" role="status" aria-live="polite">{thanks}</p>
    </div>
  );
}
