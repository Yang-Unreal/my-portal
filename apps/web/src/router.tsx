import type { JSX } from "@solidjs/web";
import { createRouter, Link } from "@tanstack/solid-router";

import Loader from "./components/loader";
import "./index.css";
import { routeTree } from "./routeTree.gen";

const Wrap = (props: { children: JSX.Element }) => <>{props.children}</>;

export const getRouter = () => {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultViewTransition: true,
    defaultPreloadStaleTime: 0,
    context: {},
    defaultPendingComponent: () => <Loader />,
    defaultNotFoundComponent: () => (
      <div class="bg-canvas-sand text-ink flex min-h-dvh flex-col items-center justify-center px-6 text-center">
        <p class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">404 · PAGE NOT FOUND</p>
        <h1 class="mt-3 text-4xl tracking-[-0.01em] sm:text-5xl">
          This route doesn&apos;t exist.
        </h1>
        <p class="text-ink-mute mt-3 max-w-md text-base">
          Return to the Liming overview or open an inquiry directly with our sourcing team.
        </p>
        <Link
          to="/"
          class="bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover mt-6 inline-flex items-center rounded-[12px] px-3.5 py-2 text-sm transition-colors"
        >
          Back to home
        </Link>
      </div>
    ),
    Wrap,
  });
  return router;
};

declare module "@tanstack/solid-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
