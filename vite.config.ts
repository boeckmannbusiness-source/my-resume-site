import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import { execFile } from "node:child_process";
import path from "path";
import { componentTagger } from "lovable-tagger";
import keystaticConfig from "./keystatic.config";

/**
 * Dev-only API for Keystatic local storage (`/api/keystatic/*`).
 * The admin UI itself is a lazy React route and is NOT loaded via this plugin.
 */
function keystaticLocalApi(): Plugin {
  return {
    name: "keystatic-local-api",
    apply: "serve",
    configureServer(server) {
      let handlerPromise: Promise<(request: Request) => Promise<any>> | undefined;

      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith("/api/keystatic")) return next();

        try {
          handlerPromise ??= import("@keystatic/core/api/generic").then(
            ({ makeGenericAPIRouteHandler }) =>
              makeGenericAPIRouteHandler({
                config: keystaticConfig,
                localBaseDirectory: __dirname,
              })
          );
          const handler = await handlerPromise;

          const chunks: Buffer[] = [];
          for await (const chunk of req) chunks.push(Buffer.from(chunk));

          const headers = new Headers();
          for (const [key, value] of Object.entries(req.headers)) {
            if (typeof value === "string") headers.set(key, value);
            else if (Array.isArray(value)) headers.set(key, value.join(", "));
          }

          const request = new Request(`http://localhost${req.url}`, {
            method: req.method,
            headers,
            body:
              req.method === "GET" || req.method === "HEAD"
                ? undefined
                : Buffer.concat(chunks),
          });

          const result = await handler(request);
          res.statusCode = result.status;
          for (const [key, value] of Object.entries(result.headers ?? {})) {
            res.setHeader(key, value as string);
          }
          if (result.body == null) {
            res.end();
          } else if (typeof result.body === "string") {
            res.end(result.body);
          } else {
            res.end(Buffer.from(result.body));
          }
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

/**
 * Dev-only: rebuild src/data/blog-index.json whenever files under
 * src/content/posts change (e.g. saved from Keystatic). Vite then reloads the
 * blog index module, so /blog shows new or changed posts without a restart.
 */
function blogIndexWatcher(): Plugin {
  return {
    name: "blog-index-watcher",
    apply: "serve",
    configureServer(server) {
      const scriptPath = path.resolve(__dirname, "scripts/build-blog-index.mjs");
      let timer: ReturnType<typeof setTimeout> | undefined;
      let building = false;
      let queued = false;

      const runBuild = () => {
        if (building) {
          queued = true;
          return;
        }
        building = true;
        execFile(process.execPath, [scriptPath], { cwd: __dirname }, (error, stdout, stderr) => {
          building = false;
          if (error) {
            server.config.logger.error(
              `blog-index rebuild failed: ${stderr || error.message}`
            );
          } else if (stdout.trim()) {
            server.config.logger.info(stdout.trim());
          }
          if (queued) {
            queued = false;
            runBuild();
          }
        });
      };

      server.watcher.on("all", (_event, file) => {
        const relative = path.relative(__dirname, file).split(path.sep).join("/");
        if (!relative.startsWith("src/content/posts/")) return;
        clearTimeout(timer);
        timer = setTimeout(runBuild, 200);
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    keystaticLocalApi(),
    blogIndexWatcher(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          // Do NOT split @keystatic into small chunks: it bundles its own React
          // copy, and splitting creates circular chunks that make React undefined
          // on other pages. It stays inside the lazy KeystaticAdmin chunk.
          if (/[\\/]node_modules[\\/]@keystatic[\\/]/.test(id)) return;
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) {
            return "react-vendor";
          }
          if (/[\\/]node_modules[\\/]@radix-ui[\\/]/.test(id)) return "ui-vendor";
          if (/[\\/]node_modules[\\/]@markdoc[\\/]/.test(id)) return "markdoc";
        },
      },
    },
  },
}));
