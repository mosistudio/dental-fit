import Script from "next/script";
import IconSprite from "../src/components/IconSprite";
import Atmos from "../src/components/Atmos";
import SiteHeader from "../src/components/SiteHeader";
import SiteDrawer from "../src/components/SiteDrawer";
import SiteFooter from "../src/components/SiteFooter";
import MobileBar from "../src/components/MobileBar";

export const metadata = {
  metadataBase: new URL("https://www.dentalfit.in"),
  icons: {
    icon: "/assets/icons/DFLogo.png",
  },
};

export const viewport = {
  themeColor: "#EEF1FA",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Caveat:wght@400;600&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/css/tokens.css" />
        <link rel="stylesheet" href="/css/site.css" />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <IconSprite />
        <div className="page">
          <Atmos />
          <SiteHeader />
          <SiteDrawer />
          <main id="main">{children}</main>
          <SiteFooter />
        </div>
        <MobileBar />
        {/* The original site.js is DOM-selector driven (reveal-on-scroll,
            drag-to-compare, mobile drawer, horizontal rails) and doesn't
            touch React state, so it's kept as-is rather than rewritten into
            hooks — it re-runs its DOMContentLoaded boot() on every full
            page load, identically to the static site. See README for notes
            on converting internal <a> tags to next/link if you want SPA-style
            client-side transitions later (site.js would then need a rework
            to re-run its `boot()` on route change instead of page load). */}
        <Script src="/js/site.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
