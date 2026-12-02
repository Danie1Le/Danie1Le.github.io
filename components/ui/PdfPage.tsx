"use client"

import { useEffect, useRef, useState } from "react";

// The share of the window the page may fill: the same limits as the image preview's max-w-[95vw] max-h-[85vh].
const FIT = { width: 0.95, height: 0.85 };
const PREVIEW = "max-w-[95vw] max-h-[85vh] shadow-2xl";

/**
 * Draws page 1 of a PDF at exactly its on-screen size and pixel density, so its text is as sharp as in a
 * PDF reader, with nothing around the page. Shows `fallback` (an image of the page) if PDF.js can't draw it.
 */
export default function PdfPage({ url, label, fallback }: { url: string; label: string; fallback: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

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
        const base = page.getViewport({ scale: 1 });
        const fit = Math.min((innerWidth * FIT.width) / base.width, (innerHeight * FIT.height) / base.height);
        const width = Math.floor(base.width * fit);
        const height = Math.floor(base.height * fit);
        const dpr = devicePixelRatio || 1;
        task?.cancel();
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        task = page.render({ canvasContext: canvas.getContext("2d")!, viewport: page.getViewport({ scale: canvas.width / base.width }) });
        // A newer draw cancels this one; any other error means PDF.js can't draw the page.
        task.promise.catch((e: Error) => { if (e?.name !== "RenderingCancelledException") fail(); });
      };
      draw();
      addEventListener("resize", draw); // also fires when the browser zoom, and so the pixel density, changes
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
  }, [url]);

  if (failed) return <img src={fallback} alt={label} className={`${PREVIEW} object-contain`} />;
  return <canvas ref={canvasRef} width={0} height={0} role="img" aria-label={label} className={`${PREVIEW} bg-white`} />;
}
