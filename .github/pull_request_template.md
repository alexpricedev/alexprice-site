## What & why

<!-- The change, and the problem it solves. Link the issue if there is one. -->

## Checks CI can't run

<!-- Delete the lines that don't apply. -->

- [ ] Verified in the browser — CI has none
- [ ] New page: a template in `src/server/templates/`, a controller in `src/server/controllers/app/`, and a route in `src/server/routes/app.tsx`
- [ ] New page in the sitemap (`SITEMAP_PATHS` in `src/server/services/seo.ts`) and `src/server/services/llms-txt.ts`
- [ ] New page's CSS `@import`ed in `src/client/style.css`; any new script is an entry in `src/server/services/bundles.ts`
- [ ] New third-party script has a CSP entry, an SRI `integrity` hash, and a `preconnect` in `layouts.tsx`
- [ ] Changed headers or metadata → `README.md` and `CLAUDE.md` still match reality

## Screenshots (optional)

<!-- Drop images here for UI changes. Before/after side by side helps. Delete this section if the change isn't user-visible. -->
