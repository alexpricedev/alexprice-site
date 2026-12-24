import { appRoutes } from "./routes/app";
import { initAssets, warnOnMissingDevBundles } from "./services/assets";
import { link, log } from "./services/logger";
import { validateEnv } from "./utils/env";
import { render500 } from "./utils/errors";
import { handleFallback } from "./utils/fallback";
import {
  handleGuarded,
  secureRoutes,
  withSecurityHeaders,
} from "./utils/security-headers";
import { registerShutdown } from "./utils/shutdown";

validateEnv();
await initAssets();
await warnOnMissingDevBundles();

const server = Bun.serve({
  port: Number(process.env.PORT),
  idleTimeout: 30,
  routes: secureRoutes({ ...appRoutes }),
  async fetch(req) {
    return handleGuarded(req, handleFallback);
  },
  // Last-resort backstop for anything the guarded pipeline doesn't catch (e.g.
  // an error thrown in routing itself). Overriding Bun's default also stops its
  // dev error page — which can leak a stack trace — from ever being served. No
  // request is available here, so headers are stamped without compression.
  error() {
    try {
      return withSecurityHeaders(render500());
    } catch {
      return new Response("Internal Server Error", {
        status: 500,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }
  },
});

registerShutdown({ server });

log.info("server", `Listening on ${link(`http://localhost:${server.port}`)}`);
