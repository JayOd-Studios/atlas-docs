import Script from "next/script";
import "./src/styles.css";

export const metadata = {
  title: "Deploy your first app — Atlas Docs",
  description:
    "A sample developer documentation site: searchable navigation, tabbed install, code blocks and versioned pages. Fictional product, built as a portfolio template by JayOd Studios."
};

export const viewport = {
  themeColor: "#ffffff"
};

const themeBoot = `(function(){try{var saved=localStorage.getItem("atlas-theme");var dark=saved?saved==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(dark)document.documentElement.setAttribute("data-theme","dark");}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script id="atlas-theme-boot" strategy="beforeInteractive">
          {themeBoot}
        </Script>
        {children}
        <noscript>Atlas Docs needs JavaScript for navigation, search and the theme switch.</noscript>
      </body>
    </html>
  );
}
