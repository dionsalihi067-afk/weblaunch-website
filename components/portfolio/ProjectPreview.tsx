"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { clsx } from "clsx";

type ProjectPreviewProps = {
  poster: string;
  video: string;
  alt: string;
  host: string;
  /** Set by the parent card on hover / keyboard focus (pointer devices). */
  active: boolean;
  priority?: boolean;
};

/**
 * Browser-framed project preview.
 * - Pointer devices: the short reel plays while the card is hovered/focused.
 * - Touch devices: it plays while the preview is mostly in view.
 * - Reduced motion: poster only, the video is never loaded.
 */
export default function ProjectPreview({
  poster,
  video,
  alt,
  host,
  active,
  priority = false,
}: ProjectPreviewProps) {
  const reduceMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [canHover, setCanHover] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (canHover || !frameRef.current) return;
    const el = frameRef.current;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [canHover]);

  const shouldPlay = !reduceMotion && (canHover ? active : inView);

  const stop = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
    setPlaying(false);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (shouldPlay) {
      // play() rejects if the browser blocks it; the poster simply stays visible.
      v.play().catch(() => setPlaying(false));
    } else {
      stop();
    }
  }, [shouldPlay, stop]);

  return (
    <div
      ref={frameRef}
      className="overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-12px_rgba(15,23,42,0.18)]"
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-3 border-b border-slate-200/80 bg-slate-50/90 px-3 py-2 sm:px-4">
        <div className="flex shrink-0 gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        </div>
        <div className="min-w-0 flex-1 truncate rounded-md bg-white px-2.5 py-1 text-center text-[11px] font-medium text-slate-500 ring-1 ring-slate-200/80 sm:text-xs">
          {host}
        </div>
        <div className="w-[42px] shrink-0" aria-hidden />
      </div>

      {/* Screen */}
      <div className="relative aspect-[64/29] overflow-hidden bg-slate-100">
        <Image
          src={poster}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 600px, (min-width: 640px) 90vw, 100vw"
          className={clsx(
            "object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
            active && !playing && "scale-[1.02]",
          )}
        />
        {!reduceMotion && (
          <video
            ref={videoRef}
            src={video}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            tabIndex={-1}
            onPlaying={() => setPlaying(true)}
            className={clsx(
              "absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300",
              playing ? "opacity-100" : "opacity-0",
            )}
          />
        )}
      </div>
    </div>
  );
}
