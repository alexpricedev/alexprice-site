import { describe, expect, test } from "bun:test";
import { renderToString } from "preact-render-to-string";
import { SITE_NAME } from "../services/seo";
import { About } from "./about";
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

  test("links to the About page", () => {
    expect(html).toContain('href="/about"');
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

describe("About", () => {
  const html = renderToString(<About />);

  // A customer said this, so an edit that changes it is wrong, not a tidy-up.
  test("quotes the customer word for word, with the cut marked", () => {
    expect(html).toContain("“My productivity</span>");
    expect(html).toContain("has tripled.</span>");
    expect(html).toContain(
      "… I’ve been able to invoice twice the amount as I did last month, and the customer’s happy.”",
    );
  });

  test("tells the Ecologi and travelling story, with the picture described", () => {
    expect(html).toContain('href="https://ecologi.com"');
    expect(html.replace(/<[^>]+>/g, "")).toContain("Zero to £20M");
    expect(html).toContain("Now I travel full time");
    expect(html).toContain("cycling the length of Britain");
    // One picture in three layers: the skydiver describes it, the rest is scenery.
    expect(html.match(/<img/g)).toHaveLength(3);
    expect(html.match(/ alt="[^"]+"/g)).toHaveLength(1);
  });

  test("links to each side project, to coaching and home", () => {
    for (const href of [
      "https://airlock.build",
      "https://billetdb.com",
      "https://billet.alexprice.dev",
      "mailto:alex@chptrs.tech?subject=Coaching",
      "/",
    ]) {
      expect(html).toContain(`href="${href}"`);
    }
  });

  test("has one page heading and no script", () => {
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html).not.toContain("<script");
  });
});

describe("Links", () => {
  test("open other sites in a new tab, and only other sites", () => {
    const html = renderToString(<Home />) + renderToString(<About />);
    const links = html.match(/<a [^>]*>/g) ?? [];
    const outside = links.filter((link) => link.includes('href="https://'));

    expect(outside).toHaveLength(5);
    expect(links.filter((link) => link.includes('target="_blank"'))).toEqual(
      outside,
    );
  });
});
