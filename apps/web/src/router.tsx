import type { JSX } from "@solidjs/web";
import { createRouter } from "@tanstack/solid-router";

import Loader from "./components/loader";
import "./index.css";
import { routeTree } from "./routeTree.gen";

const Wrap = (props: { children: JSX.Element }) => <>{props.children}</>;

export const getRouter = () => {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
    context: {},
    defaultPendingComponent: () => <Loader />,
    defaultNotFoundComponent: () => <div>Not Found</div>,
    Wrap,
  });
  return router;
};

declare module "@tanstack/solid-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
