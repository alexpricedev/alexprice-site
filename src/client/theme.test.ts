import { describe, expect, test } from "bun:test";

// The site is light-only. This reads the stylesheet itself, because the
// regression that matters is silent: a `prefers-color-scheme` block would give
// dark-mode users a palette nobody designed, with nothing failing.
const css = await Bun.file(`${import.meta.dir}/base.css`).text();

describe("base.css theme", () => {
  test("is light-only: nothing reads the OS colour-scheme preference", () => {
    expect(css).not.toContain("prefers-color-scheme");
    expect(css).not.toContain("data-theme");
  });

  test("declares an explicit light color-scheme so the browser chrome follows", () => {
    expect(css).toContain("color-scheme: light");
  });
});
