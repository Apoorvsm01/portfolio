"use client";

import { useRef } from "react";
import { asset } from "../../lib/asset";
import { site } from "../../../content/site";
import { FadeImage } from "../FadeImage";

// An image that opens full size in a native <dialog> on click. Esc closes it and the browser returns
// focus to the trigger. Opening/closing fades only when the visitor has not asked for reduced motion.
export function ZoomImage({
  src,
  alt,
  width,
  height,
  className = "",
  loading = "lazy",
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  loading?: "lazy" | "eager";
}) {
  const ref = useRef<HTMLDialogElement | null>(null);
  return (
    <>
      <button
        type="button"
        className="cs-zoom-trigger"
        aria-label={`${site.caseStudy.zoomLabel}: ${alt}`}
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
      >
        <FadeImage src={src} alt={alt} width={width} height={height} loading={loading} className={className} />
      </button>
      <dialog
        ref={ref}
        className="cs-zoom-dialog"
        aria-label={alt}
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <form method="dialog">
          <button type="submit" className="cs-zoom-close" autoFocus>
            {site.caseStudy.closeLabel}
          </button>
        </form>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(src)} alt={alt} className="cs-zoom-img" />
      </dialog>
    </>
  );
}
