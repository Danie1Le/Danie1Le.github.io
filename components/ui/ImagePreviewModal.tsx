"use client"

import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useMounted } from "@/hooks/useMounted";
import { useReturnFocusToKeyboardUsers } from "@/hooks/useReturnFocusToKeyboardUsers";
import { useScrollLock } from "@/hooks/useScrollLock";
import { isPdf } from "@/lib/content";
import { ICON } from "@/lib/styles";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import PdfPage from "./PdfPage";

type Download = { href: string; filename: string };

interface ImagePreviewModalProps {
  /** An image, or a PDF whose first page is drawn sharp at screen size. */
  src: string | null;
  onClose: () => void;
  download?: Download;
  alt?: string;
  /** For a PDF: an image of its page, shown if PDF.js can't draw it. */
  fallback?: string;
  /** For a PDF: the page size in points, to reserve its space before it is drawn. */
  page?: { width: number; height: number };
}

export default function ImagePreviewModal({ src, onClose, download, alt = "Preview", fallback, page }: ImagePreviewModalProps) {
  const mounted = useMounted();
  const open = Boolean(src);
  const dialog = useRef<HTMLDivElement>(null);
  useReturnFocusToKeyboardUsers(open);
  useEscapeKey(open, onClose);
  useScrollLock(open);
  // After useReturnFocusToKeyboardUsers has noted the opener: move focus into the dialog.
  useEffect(() => {
    if (open && mounted) dialog.current?.focus({ preventScroll: true });
  }, [open, mounted]);

  if (!src || !mounted) return null;

  return createPortal(
    <div
      ref={dialog}
      tabIndex={-1}
      className="fixed inset-0 z-50 flex items-center justify-center outline-none"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md animate-in fade-in duration-200" onClick={onClose} aria-hidden="true" />
      <div className="relative flex flex-col items-center gap-3 animate-in fade-in zoom-in-95 duration-200 ease-out">
        <CloseButton onClose={onClose} />
        {isPdf(src) && page ? (
          <PdfPage url={src} label={alt} fallback={fallback ?? ""} page={page} />
        ) : (
          <img src={src} alt={alt} className={`max-w-[95vw] object-contain shadow-2xl ${download ? "max-h-[85vh]" : "max-h-[90vh]"}`} />
        )}
        {download && <DownloadButton {...download} />}
      </div>
    </div>,
    document.body
  );
}

function CloseButton({ onClose }: { onClose: () => void }) {
  return (
    <button
      onClick={onClose}
      aria-label="Close preview"
      className="absolute top-2 right-2 z-10 inline-flex items-center justify-center h-9 px-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
    >
      <X className={ICON} />
    </button>
  );
}

function DownloadButton({ href, filename }: Download) {
  return (
    <a href={href} download={filename} className="btn-brand t-small">
      Download
    </a>
  );
}
