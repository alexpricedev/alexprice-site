import { describe, expect, test } from "bun:test";
import { renderToString } from "preact-render-to-string";
import { SITE_NAME } from "../services/seo";
import { Home } from "./home";
import { SoftwareFactory } from "./software-factory";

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

  test("sets data-page, which home.css scopes its colours and font to", () => {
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

// The factory page carries its diagram as inline SVG, and the client animation
// reaches into it by id. These lock the ids and the still frame the client depends
// on, so a template edit can't silently strand the animation.
describe("SoftwareFactory", () => {
  const html = renderToString(<SoftwareFactory />);

  test("renders the explainer sections", () => {
    expect(html).toContain(
      "A ticket goes in. A reviewed pull request comes out.",
    );
    expect(html).toContain("Humans at both ends. Agents in the middle.");
  });

  test("carries the board diagram and its still frame", () => {
    expect(html).toContain('id="scene2"');
    expect(html).toContain('id="todo"');
    expect(html).toContain('id="prs"');
    expect(html).toContain('id="flying1"');
    expect(html).toContain('id="mcount"');
  });

  test("links back to the home page", () => {
    expect(html).toContain('href="/"');
    expect(html).toContain('data-page="software-factory"');
  });

  test("names the person at the top, with a way home", () => {
    expect(html).toContain('class="masthead"');
    expect(html).toContain(SITE_NAME);
  });

  // Dark-only: the head has to say so, or the browser paints a light form
  // control or scrollbar before the stylesheet lands.
  test("forces the dark theme in the head", () => {
    expect(html).toContain('name="color-scheme" content="dark"');
    expect(html).toContain('name="theme-color" content="#1E1B2E"');
    expect(html).not.toContain("prefers-color-scheme");
  });
});
