import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { Providers } from "@/components/providers";
import { Toaster } from "@/components/ui/sonner";

import appCss from "../index.css?url";

export type RouterAppContext = Record<string, never>;

const SITE_TITLE = "LIMING — China Sourcing & Export Partner Since 2006";
const SITE_DESCRIPTION =
  "LIMING is a China-based sourcing and export partner established in 2006, connecting buyers in Europe and South America with manufacturers across automobiles, motorcycles, machinery, furniture, and modular housing.";

const CRITICAL_CSS = `
html, body { background-color: #f4f4ed; margin: 0; }
html[data-intro-bg="dark"], html[data-intro-bg="dark"] body { background-color: #111112; }
[data-intro-preloader] { position: fixed; inset: 0; z-index: 50; overflow: hidden; pointer-events: auto; }
[data-intro-curtain-row] { position: absolute; left: -2px; width: calc(100% + 4px); height: 51dvh; display: flex; }
[data-intro-curtain-row="top"] { top: 0; }
[data-intro-curtain-row="bottom"] { bottom: 0; }
[data-intro-curtain-block] { flex: 1 1 0%; height: 100%; background-color: #111112; }
@media (max-width: 639px) { [data-intro-hidden-mobile] { display: none; } }
[data-intro-logo-stage] { position: relative; z-index: 10; display: flex; width: 100%; height: 100%; align-items: center; justify-content: center; }
[data-intro-logo-wrap] { position: relative; display: inline-block; width: 11rem; }
@media (min-width: 768px) { [data-intro-logo-wrap] { width: 16rem; } }
[data-intro-logo-wrap] svg { display: block; width: 100%; height: auto; }
[data-intro-logo-dim] { color: rgba(244, 244, 237, 0.15); }
[data-intro-logo-bright] { position: absolute; inset: 0; color: #f4f4ed; }
`.trim();

export const Route = createRootRouteWithContext<RouterAppContext>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: SITE_TITLE,
      },
      {
        name: "description",
        content: SITE_DESCRIPTION,
      },
      {
        name: "theme-color",
        content: "#f4f4ed",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:site_name",
        content: "LIMING",
      },
      {
        property: "og:url",
        content: "https://limingcn.com/",
      },
      {
        property: "og:title",
        content: SITE_TITLE,
      },
      {
        property: "og:description",
        content: SITE_DESCRIPTION,
      },
      {
        name: "twitter:card",
        content: "summary",
      },
      {
        name: "twitter:title",
        content: SITE_TITLE,
      },
      {
        name: "twitter:description",
        content: SITE_DESCRIPTION,
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://limingcn.com/",
      },
      {
        rel: "icon",
        href: "/favicon.ico",
        sizes: "48x48",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "96x96",
        href: "/favicon-96x96.png",
      },
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/favicon-light.svg",
        media: "(prefers-color-scheme: light)",
      },
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/favicon-dark.svg",
        media: "(prefers-color-scheme: dark)",
      },
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: "/apple-touch-icon.png",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),

  component: RootDocument,
});

function RootDocument() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Critical inline CSS to prevent pre-stylesheet FOUC
          dangerouslySetInnerHTML={{ __html: CRITICAL_CSS }}
        />
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Prevent cold-cache white flash on root preloader
          dangerouslySetInnerHTML={{
            __html:
              'if(window.location.pathname==="/"){document.documentElement.dataset.introBg="dark";}',
          }}
        />
        <HeadContent />
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Static schema.org WebSite JSON-LD
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "LIMING",
              url: "https://limingcn.com/",
            }),
          }}
        />
      </head>
      <body>
        <div className="bg-background text-foreground flex min-h-dvh flex-col">
          <Providers>
            <Outlet />
          </Providers>
        </div>
        <Toaster richColors />

        <TanStackRouterDevtools position="bottom-left" />
        <Scripts />
      </body>
    </html>
  );
}
