import { describe, expect, test } from "bun:test";
import { renderToString } from "preact-render-to-string";
import { SITE_NAME } from "../services/seo";
import { Home } from "./home";

describe("Home", () => {
  const html = renderToString(<Home />);

  test("names the person, once, as the page heading", () => {
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html).toContain(`>${SITE_NAME}</h1>`);
  });

  test("points to CHPTRS and to the coaching email", () => {
    expect(html).toContain('href="https://chptrs.tech"');
    expect(html).toContain('href="mailto:alex@chptrs.tech?subject=Coaching"');
  });

  // Split across two spans, so without the label it is read out as two words.
  test("reads SOFT and WARE as one word", () => {
    expect(html).toContain('role="img" aria-label="Software"');
  });

  test("sets data-page, so a stylesheet or script can tell the pages apart", () => {
    expect(html).toContain('data-page="home"');
  });

  test("ships no script", () => {
    expect(html).not.toContain("<script");
  });

  test("is light, with browser chrome to match", () => {
    expect(html).toContain('name="color-scheme" content="light"');
    expect(html).toContain('name="theme-color" content="#D6D6D6"');
    expect(html).not.toContain("prefers-color-scheme");
  });
});
