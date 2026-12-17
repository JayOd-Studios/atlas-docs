"use client"

import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react"
import { Toaster as Sonner } from "sonner";

// Theme comes from Atlas' own theme state (data-theme + .dark on <html>),
// not from next-themes, so the toast always matches the page theme.
const Toaster = ({ theme = "light", ...props }) => {
  return (
    <Sonner
      theme={theme}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={
        {
          "--normal-bg": "var(--panel)",
          "--normal-text": "var(--text)",
          "--normal-border": "var(--line)",
          "--border-radius": "10px"
        }
      }
      toastOptions={{ classNames: { toast: "docs-toast" } }}
      {...props}
    />
  )
}

export { Toaster }
