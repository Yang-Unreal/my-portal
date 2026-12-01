import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ command }) => {
  const plugins = [
    tsconfigPaths(),
    tailwindcss(),
    tanstackStart(),
    ...(command === "build" ? [nitro()] : []),
    viteReact(),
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
          // run before @tanstack/react-start has initialized.
          rolldownOptions: { output: { strictExecutionOrder: true } },
        },
      },
    },
  };
});
