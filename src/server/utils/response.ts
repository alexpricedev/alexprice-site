import type { JSX } from "preact";
import { renderToString } from "preact-render-to-string";

// Security headers are applied centrally to every response — see `secureRoutes`
// and the `fetch` fallback in main.ts — so producers here only set
// content-specific headers.

export const render = (
  element: JSX.Element,
  // Content-specific extras only. HTML gets `Cache-Control: no-store` from
  // `withSecurityHeaders`, so an extra is only needed to *relax* it, e.g.
  // `{ "Cache-Control": "public, max-age=60" }`. Content-Type is set here and
  // can't be overridden.
  headers: Record<string, string> = {},
): Response =>
  new Response(`<!DOCTYPE html>${renderToString(element)}`, {
    headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
  });
