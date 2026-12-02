"use client"

import { useEffect, useRef, useState } from "react";

type PageSize = { width: number; height: number };

// The share of the window the page may fill: 95% of the width and 85% of the height, the same limits as the image preview.
const FIT = { width: 0.95, height: 0.85 };
// What sits under the page in the dialog: the Download button (btn-brand's 3rem min height) and the gap-3 above it.
const BELOW_PAGE = 48 + 12;

/**
 * The largest whole-device-pixel bitmap of the page that fits the window, and the CSS size that shows it 1:1.
 * Both the reserved space and the draw use it, so they always agree.
 */
function fitPage(page: PageSize) {
  const dpr = devicePixelRatio || 1;
  const maxHeight = Math.min(innerHeight * FIT.height, innerHeight - BELOW_PAGE);
  const cssWidth = Math.min(innerWidth * FIT.width, (maxHeight * page.width) / page.height);
  const bitmapWidth = Math.max(1, Math.floor(cssWidth * dpr));
  const bitmapHeight = Math.max(1, Math.floor((bitmapWidth * page.height) / page.width));
  return { bitmapWidth, bitmapHeight, width: bitmapWidth / dpr, height: bitmapHeight / dpr };
}

/**
 * Draws page 1 of a PDF at exactly its on-screen size and pixel density, so its text is as sharp as in a
 * PDF reader, with nothing around the page. `page` is the PDF's page size: it reserves the space before
 * PDF.js loads. Shows `fallback` (an image of the page) if PDF.js can't draw it.
 */
export default function PdfPage({ url, label, fallback, page: pageSize }: { url: string; label: string; fallback: string; page: PageSize }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const [size, setSize] = useState(() => fitPage(pageSize));

  useEffect(() => {
    const resize = () => setSize(fitPage(pageSize)); // also fires when the browser zoom, and so the pixel density, changes
    addEventListener("resize", resize);
    return () => removeEventListener("resize", resize);
  }, [pageSize]);

  useEffect(() => {
    let stopped = false;
    let cleanup = () => {};
    const fail = () => { if (!stopped) setFailed(true); };

    (async () => {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.js"; // copied from pdfjs-dist by scripts/copy-pdf-worker.mjs
      const doc = await pdfjs.getDocument({ url, isEvalSupported: false }).promise;
      cleanup = () => void doc.destroy();
      if (stopped) return cleanup();
      const page = await doc.getPage(1);
      if (stopped) return;

      let task: ReturnType<typeof page.render> | null = null;
      const draw = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const { bitmapWidth, bitmapHeight } = fitPage(pageSize);
        task?.cancel();
        canvas.width = bitmapWidth; // only the bitmap: its CSS size comes from `size`, which the same helper sets
        canvas.height = bitmapHeight;
        const scale = bitmapWidth / page.getViewport({ scale: 1 }).width;
        task = page.render({ canvasContext: canvas.getContext("2d")!, viewport: page.getViewport({ scale }) });
        // A newer draw cancels this one; any other error means PDF.js can't draw the page.
        task.promise.catch((e: Error) => { if (e?.name !== "RenderingCancelledException") fail(); });
      };
      draw();
      addEventListener("resize", draw);
      cleanup = () => {
        removeEventListener("resize", draw);
        task?.cancel();
        void doc.destroy();
      };
    })().catch(fail);

    return () => {
      stopped = true;
      cleanup();
    };
  }, [url, pageSize]);

  const style = { width: size.width, height: size.height };
  if (failed) return <img src={fallback} alt={label} style={style} className="shadow-2xl object-contain" />;
  return <canvas ref={canvasRef} style={style} role="img" aria-label={label} className="shadow-2xl bg-white" />;
}
