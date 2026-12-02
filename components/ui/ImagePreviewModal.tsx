"use client"

import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useMounted } from "@/hooks/useMounted";
import { useReturnFocusToKeyboardUsers } from "@/hooks/useReturnFocusToKeyboardUsers";
import { useScrollLock } from "@/hooks/useScrollLock";
import { ICON } from "@/lib/styles";
import { X } from "lucide-react";
import { createPortal } from "react-dom";

type Download = { href: string; filename: string };

interface ImagePreviewModalProps {
  src: string | null;
  onClose: () => void;
  download?: Download;
  alt?: string;
  /**
   * "screen" shrinks the image to fit the window (posters). "width" shows a tall page at a readable
   * width and lets it scroll, since fitting a letter page to a 1080p window's height leaves small, soft text.
   */
  fit?: "screen" | "width";
}

export default function ImagePreviewModal({ src, onClose, download, alt = "Preview", fit = "screen" }: ImagePreviewModalProps) {
  const mounted = useMounted();
  const open = Boolean(src);
  useReturnFocusToKeyboardUsers(open);
  useEscapeKey(open, onClose);
  useScrollLock(open);

  if (!src || !mounted) return null;

  const byWidth = fit === "width";
  return createPortal(
    <div
      className={`fixed inset-0 z-50 flex justify-center ${byWidth ? "items-start overflow-y-auto overscroll-contain" : "items-center"}`}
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
          className={`shadow-2xl ${
            byWidth ? "w-full h-auto" : `max-w-[95vw] object-contain ${download ? "max-h-[85vh]" : "max-h-[90vh]"}`
          }`}
        />
        {download && <DownloadButton {...download} sticky={byWidth} />}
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

function DownloadButton({ href, filename, sticky }: Download & { sticky: boolean }) {
  return (
    <a href={href} download={filename} className={`btn-brand t-small ${sticky ? "sticky bottom-4 shadow-lg" : ""}`}>
      Download
    </a>
  );
}
