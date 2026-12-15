import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { joinAnd } from "./text.ts";
import { sharedTools } from "./tools.ts";
import { highlights } from "./content/highlights.ts";
import { isPdf, isVideo, projects } from "./content/projects.ts";
import { resume } from "./content/contact.ts";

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

test("content: films are videos on the project's own site, or in public/media/ when it has none, and demo labels sit on a demo", () => {
  for (const p of projects) {
    if (p.film) {
      assert.ok(isVideo(p.film), p.title);
      if (p.live) assert.ok(site(p.film) === site(p.live), p.title);
      else assert.ok(p.film.startsWith("/media/") && existsSync(`public${p.film}`), p.title);
    }
    if (p.liveLabel) assert.ok(p.live && !isVideo(p.live), p.title);
  }
});

test("isPdf tells the resume PDF from images", () => {
  assert.equal(isPdf(resume.pdf), true);
  assert.equal(isPdf(resume.image), false);
});

test("the resume files exist, and the worker copy step points at a real worker", () => {
  assert.ok(existsSync(`public${resume.pdf}`), resume.pdf);
  assert.ok(existsSync(`public${resume.image}`), resume.image);
  const worker = readFileSync("scripts/copy-pdf-worker.mjs", "utf8").match(/"(node_modules\/pdfjs-dist\/build\/[^"]+)"/)?.[1];
  assert.ok(worker && existsSync(worker), `worker: ${worker}`);
});
