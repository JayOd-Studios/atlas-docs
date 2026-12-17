import Script from "next/script";

import DocsShell from "./src/components/DocsShell.jsx";
import "./src/styles.css";

export const metadata = {
  title: {
    default: "Deploy your first app — Atlas Docs",
    template: "%s"
  },
  description:
    "Atlas Docs — clean technical documentation sample: sidebar navigation, command search, build-time highlighted code blocks, flags reference and error codes. Fictional product, built as a portfolio template by JayOd Studios."
};

export const viewport = {
  themeColor: "#ffffff"
};

// Set the theme before first paint: saved choice first, system preference next.
const themeBoot = `(function(){try{var saved=localStorage.getItem("atlas-theme");var dark=saved?saved==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(dark){document.documentElement.setAttribute("data-theme","dark");document.documentElement.classList.add("dark");}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script id="atlas-theme-boot" strategy="beforeInteractive">
          {themeBoot}
        </Script>
        <DocsShell>{children}</DocsShell>
        <noscript>
          Atlas Docs needs JavaScript for search, the theme switch and the
          table of contents.
        </noscript>
      </body>
    </html>
  );
}
