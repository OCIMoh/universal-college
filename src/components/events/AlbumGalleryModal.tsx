"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Image from "next/image";
import type { CampusEvent } from "@/data/events.config";

interface AlbumGalleryModalProps {
  album: CampusEvent | null;
  onClose: () => void;
}

export default function AlbumGalleryModal({ album, onClose }: AlbumGalleryModalProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const thumbnailStripRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const isSwiping = useRef(false);

  // Reset to first photo whenever album changes
  useEffect(() => {
    setActiveIdx(0);
  }, [album]);

  const total = album ? album.photos.length : 0;

  const handlePrev = useCallback(() => {
    if (!total) return;
    setActiveIdx((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    if (!total) return;
    setActiveIdx((prev) => (prev + 1) % total);
  }, [total]);

  // Touch swipe support for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    isSwiping.current = false;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 40) {
      isSwiping.current = true;
      if (deltaX < 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  // Click on surrounding dark backdrop to exit modal
  const handleBackdropClick = () => {
    if (isSwiping.current) {
      isSwiping.current = false;
      return;
    }
    onClose();
  };

  // Keyboard navigation (Arrow keys + Esc)
  useEffect(() => {
    if (!album) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [album, handlePrev, handleNext, onClose]);

  // Lock body scroll while modal is open
  useEffect(() => {
    if (!album) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow || "";
    };
  }, [album]);

  // Scroll active thumbnail into view
  useEffect(() => {
    if (!thumbnailStripRef.current) return;
    const activeThumb = thumbnailStripRef.current.children[activeIdx] as HTMLElement | undefined;
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }, [activeIdx]);

  if (!album) return null;

  const currentPhoto = album.photos[activeIdx];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col justify-between select-none animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="w-full px-6 py-4 border-b border-white/10 flex items-center justify-between text-white z-10 bg-black/60 backdrop-blur-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h3 className="font-serif text-lg md:text-xl font-normal leading-tight">
                {album.title}
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono text-[10px] font-medium tracking-wide">
                {album.date}
              </span>
            </div>
            <p className="font-mono text-[11px] text-white/50 mt-0.5">
              {total === 1
                ? "Campus Snapshot • 1 Curated Photo"
                : `Photo ${activeIdx + 1} of ${total} • ${album.photoCount} Photos`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {total > 1 && (
            <span className="hidden md:inline font-mono text-[11px] text-white/40">
              Use ← / → keys to navigate • Esc to close
            </span>
          )}
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-mono text-base transition-colors"
            title="Close Gallery (Esc)"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Main Image Stage with Next/Prev Arrows & Touch Swipe (clicking surrounding backdrop closes modal) */}
      <div
        className="relative flex-1 w-full flex items-center justify-center px-4 md:px-16 py-4 overflow-hidden touch-pan-y"
        onClick={handleBackdropClick}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Previous Button */}
        {total > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            className="absolute left-4 md:left-6 z-20 w-12 h-12 rounded-full bg-black/60 hover:bg-black/90 border border-white/15 text-white flex items-center justify-center text-xl transition-all hover:scale-110 backdrop-blur-md"
            title="Previous Photo (←)"
          >
            ‹
          </button>
        )}

        {/* Current Image (exact visual bounds: clicks on the photo stay open, clicks surrounding exit) */}
        <Image
          src={currentPhoto}
          alt={`${album.title} photo ${activeIdx + 1}`}
          width={1600}
          height={1200}
          priority
          onClick={(e) => e.stopPropagation()}
          className={`w-auto h-auto object-contain select-none shadow-2xl rounded-xl transition-all duration-300 pointer-events-auto ${
            total > 1 ? "max-h-[70vh] max-w-[85vw]" : "max-h-[80vh] max-w-[90vw]"
          }`}
        />

        {/* Next Image Background Preloader (ensures zero stutter on next click) */}
        {total > 1 && (
          <div className="hidden" aria-hidden="true">
            <Image
              src={album.photos[(activeIdx + 1) % total]}
              alt="Preload"
              width={10}
              height={10}
              priority
            />
          </div>
        )}

        {/* Next Button */}
        {total > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            className="absolute right-4 md:right-6 z-20 w-12 h-12 rounded-full bg-black/60 hover:bg-black/90 border border-white/15 text-white flex items-center justify-center text-xl transition-all hover:scale-110 backdrop-blur-md"
            title="Next Photo (→)"
          >
            ›
          </button>
        )}
      </div>

      {/* Bottom Thumbnail Strip (Rendered only when multiple photos exist, thumbnails lazy loaded) */}
      {total > 1 && (
        <div
          className="w-full px-6 py-3 border-t border-white/10 bg-black/70 backdrop-blur-md z-10"
          onClick={(e) => e.stopPropagation()}
        >
          <div
            ref={thumbnailStripRef}
            className="flex items-center gap-2 overflow-x-auto py-1 max-w-7xl mx-auto scrollbar-none"
          >
            {album.photos.map((photo, idx) => {
              // Only render thumbnails within ±8 of the active index (windowing)
              // Always render the active one; skip far-away ones to avoid 100+ img nodes
              const distance = Math.abs(idx - activeIdx);
              const isVisible = distance <= 8;
              return (
                <button
                  key={photo + idx}
                  onClick={() => setActiveIdx(idx)}
                  className={`relative w-14 h-14 md:w-16 md:h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all duration-200 ${
                    activeIdx === idx
                      ? "border-emerald-400 scale-105 shadow-[0_0_15px_rgba(52,211,153,0.4)]"
                      : "border-white/15 opacity-50 hover:opacity-100 hover:border-white/40"
                  }`}
                >
                  {isVisible && (
                    <Image
                      src={photo}
                      alt={`Thumb ${idx + 1}`}
                      fill
                      sizes="64px"
                      loading="lazy"
                      className="object-cover"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
