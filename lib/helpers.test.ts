import assert from "node:assert/strict";
import { test } from "node:test";
import { joinAnd } from "./text.ts";
import { sharedTools } from "./tools.ts";
import { highlights } from "./content/highlights.ts";
import { isVideo, projects } from "./content/projects.ts";

test("joinAnd reads like a sentence", () => {
  assert.equal(joinAnd(["a"]), "a");
  assert.equal(joinAnd(["a", "b"]), "a and b");
  assert.equal(joinAnd(["a", "b", "c"]), "a, b and c");
});

test("sharedTools counts, drops one-offs and lists them A to Z", () => {
  const list = [{ tech: ["Z", "B", "C"] }, { tech: ["Z", "B"] }, { tech: ["Z"] }];
  assert.deepEqual(sharedTools(list), [["B", 2], ["Z", 3]]);
});

test("the real projects give filters that each match more than one project", () => {
  for (const [tool, n] of sharedTools(projects)) assert.equal(projects.filter((p) => p.tech.includes(tool)).length, n);
});

test("content: every project has a picture, every figure is a percentage", () => {
  for (const p of projects) assert.ok(p.images.length > 0, p.title);
  for (const h of highlights) for (const m of h.metrics) assert.ok(m.value >= 0 && m.value <= 100, `${h.where}: ${m.label}`);
});

// A GitHub Pages project site: the origin plus the repo's first path segment.
const site = (url: string) => {
  const u = new URL(url);
  return `${u.origin}/${u.pathname.split("/")[1]}`;
};

test("content: films are videos on the project's own site, and demo labels sit on a demo", () => {
  for (const p of projects) {
    if (p.film) {
      assert.ok(p.film.startsWith("https://") && isVideo(p.film), p.title);
      assert.ok(p.live && site(p.film) === site(p.live), p.title);
    }
    if (p.liveLabel) assert.ok(p.live && !isVideo(p.live), p.title);
  }
});

test("content: the resume viewer shows a vector SVG with a white page and no scripts", async () => {
  const { readFile } = await import("node:fs/promises");
  const { resume } = await import("./content/contact.ts");
  assert.ok(resume.image.endsWith(".svg"));
  const svg = await readFile(new URL(`../public${resume.image}`, import.meta.url), "utf8");
  assert.match(svg, /<rect width="612" height="792" fill="#fff"\/>/);
  assert.doesNotMatch(svg, /<script|<foreignObject|<image|href="https?:/i);
});
