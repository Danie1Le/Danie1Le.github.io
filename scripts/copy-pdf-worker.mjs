// Next 14 can't bundle PDF.js's worker (its minifier treats the module as a script), so it is served as a
// static file instead: copied from the pinned pdfjs-dist before every dev run and build, and never committed.
// It is saved as .js so every server sends it as JavaScript, which module workers require.
import { copyFileSync } from "node:fs";

copyFileSync("node_modules/pdfjs-dist/build/pdf.worker.min.mjs", "public/pdf.worker.min.js");
