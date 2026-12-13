import solid from "@solidjs/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/solid-start/plugin/vite";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ command }) => {
  const plugins = [
    tsconfigPaths(),
    tailwindcss(),
    tanstackStart(),
    // Solid's compiler must run after Start's plugin.
    solid({ ssr: true }),
    ...(command === "build" ? [nitro()] : []),
  ];

  return {
    plugins,
    server: {
      port: 3001,
      proxy: {
        "/api": {
          target: "http://localhost:8080",
          changeOrigin: true,
        },
      },
    },
    environments: {
      ssr: {
        build: {
          // Rolldown can split the server bundle into chunks that import each other; keep module
          // evaluation in source order so top-level createMiddleware/createServerFn calls never
          // run before @tanstack/solid-start has initialized.
          rolldownOptions: { output: { strictExecutionOrder: true } },
        },
      },
    },
  };
});
