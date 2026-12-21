import type { JSX } from "@solidjs/web";
import { HydrationScript } from "@solidjs/web";
import { createRootRouteWithContext, HeadContent, Scripts } from "@tanstack/solid-router";
import { Providers } from "@/components/providers";
import { Toaster } from "@/components/ui/sonner";

import appCss from "../index.css?url";

export type RouterAppContext = Record<string, never>;

const SITE_TITLE = "Liming — China Sourcing & Export Partner Since 2006";
const SITE_DESCRIPTION =
  "Liming is a China-based sourcing and export partner established in 2006, connecting buyers in Europe and South America with manufacturers across automobiles, motorcycles, machinery, furniture, and modular housing.";

function RouteError() {
  return (
    <div class="bg-canvas-sand text-ink flex min-h-dvh flex-col items-center justify-center p-6 text-center">
      <p class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">SYSTEM NOTICE</p>
      <h1 class="mt-2 text-2xl">Something went wrong</h1>
      <p class="text-ink-mute mt-2 text-sm">
        An unexpected error occurred while rendering this page.
      </p>
    </div>
  );
}

const CRITICAL_BASE_CSS = `
html, body { background-color: #f4f2f0; color: #0c0a08; margin: 0; }
`.trim();

export const Route = createRootRouteWithContext<RouterAppContext>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "theme-color", content: "#f4f2f0" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Liming" },
      { property: "og:url", content: "https://limingcn.com/" },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: "https://limingcn.com/" },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", type: "image/png", sizes: "96x96", href: "/favicon-96x96.png" },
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
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "stylesheet", href: appCss },
    ],
  }),

  shellComponent: RootDocument,
  errorComponent: RouteError,
});

function RootDocument(props: { children: JSX.Element }) {
  return (
    <html lang="en">
      <head>
        <HydrationScript />
        <style>{CRITICAL_BASE_CSS}</style>
        <HeadContent />
        <script
          type="application/ld+json"
          innerHTML={JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Liming",
            url: "https://limingcn.com/",
          })}
        />
      </head>
      <body>
        <div class="bg-canvas-sand text-ink flex min-h-dvh flex-col">
          <Providers>{props.children}</Providers>
        </div>
        <Toaster richColors />
        <Scripts />
      </body>
    </html>
  );
}
