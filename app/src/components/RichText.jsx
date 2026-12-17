import { Fragment } from "react";

// Renders `inline code` spans inside plain-text copy from data.mjs.
export default function RichText({ text }) {
  const parts = String(text)
    .split(/(`[^`]+`)/g)
    .filter(Boolean);

  return parts.map((part, index) => {
    if (part.length > 2 && part.startsWith("`") && part.endsWith("`")) {
      return <code key={index}>{part.slice(1, -1)}</code>;
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}
