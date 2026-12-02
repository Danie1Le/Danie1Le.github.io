"use client"

import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useMounted } from "@/hooks/useMounted";
import { useReturnFocusToKeyboardUsers } from "@/hooks/useReturnFocusToKeyboardUsers";
import { useScrollLock } from "@/hooks/useScrollLock";
import { ICON } from "@/lib/styles";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

type Download = { href: string; filename: string };

interface ImagePreviewModalProps {
  src: string | null;
  onClose: () => void;
  download?: Download;
  alt?: string;
  /** "screen" fits the image to the window; "width" shows a tall page at a readable width and scrolls. */
  fit?: "screen" | "width";
  /** The image's pixel size, so the layout holds its place while a large image loads. */
  size?: { width: number; height: number };
}

export default function ImagePreviewModal({ src, onClose, download, alt = "Preview", fit = "screen", size }: ImagePreviewModalProps) {
  const mounted = useMounted();
  const open = Boolean(src);
  const dialog = useRef<HTMLDivElement>(null);
  useReturnFocusToKeyboardUsers(open);
  useEscapeKey(open, onClose);
  useScrollLock(open);
  // After useReturnFocusToKeyboardUsers has noted the opener: move focus in, so keys scroll the dialog, not the locked page.
  useEffect(() => {
    if (open && mounted) dialog.current?.focus({ preventScroll: true });
  }, [open, mounted]);

  if (!src || !mounted) return null;

  const byWidth = fit === "width";
  return createPortal(
    <div
      ref={dialog}
      tabIndex={-1}
      className={`fixed inset-0 z-50 flex justify-center outline-none ${byWidth ? "items-start overflow-y-auto overscroll-contain" : "items-center"}`}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
    >
      <div className="fixed inset-0 bg-black/70 backdrop-blur-md animate-in fade-in duration-200" onClick={onClose} aria-hidden="true" />
      <div
        className={`relative flex flex-col items-center gap-3 animate-in fade-in zoom-in-95 duration-200 ease-out ${
          byWidth ? "w-[min(95vw,1100px)] my-6" : ""
        }`}
      >
        <CloseButton onClose={onClose} sticky={byWidth} />
        <img
          src={src}
          alt={alt}
          width={size?.width}
          height={size?.height}
          className={`shadow-2xl ${
            byWidth ? "w-full h-auto" : `max-w-[95vw] object-contain ${download ? "max-h-[85vh]" : "max-h-[90vh]"}`
          }`}
        />
        {download && <DownloadButton {...download} />}
      </div>
    </div>,
    document.body
  );
}

function CloseButton({ onClose, sticky }: { onClose: () => void; sticky: boolean }) {
  return (
    <button
      onClick={onClose}
      aria-label="Close preview"
      className={`${
        sticky ? "sticky top-3 self-end -mb-12 mr-2" : "absolute top-2 right-2"
      } z-10 inline-flex items-center justify-center h-9 px-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors`}
    >
      <X className={ICON} />
    </button>
  );
}

function DownloadButton({ href, filename }: Download) {
  return (
    <a href={href} download={filename} className="btn-brand t-small sticky bottom-4 shadow-lg">
      Download
    </a>
  );
}
