'use client';

import { useCallback, useEffect, useRef } from 'react';
import { useVideoStore } from './store';

interface VideoPlayerProps {
  thumbnailUrl: string;
  videoId?: string;
}

export default function VideoPlayer({ thumbnailUrl, videoId = 'dQw4w9WgXcQ' }: VideoPlayerProps) {
  const { playerMounted, mountPlayer, isWide, toggleWide, setFullscreen } = useVideoStore();
  const containerRef = useRef<HTMLDivElement>(null);

  const handlePlay = useCallback(() => {
    mountPlayer();
  }, [mountPlayer]);

  // Track fullscreen changes from any trigger (ESC key, browser UI)
  useEffect(() => {
    const onFsChange = () => {
      setFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, [setFullscreen]);

  const handleMaximize = useCallback(async () => {
    const el = containerRef.current;
    if (!el) return;

    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
        // Lock to landscape on mobile if API is available
        if ('screen' in window && 'orientation' in screen) {
          try {
            await (screen.orientation as any).lock('landscape');
          } catch {
            // Orientation lock not supported or not a mobile — silently ignore
          }
        }
      } else {
        await document.exitFullscreen();
        try {
          if ('screen' in window && 'orientation' in screen) {
            (screen.orientation as any).unlock();
          }
        } catch {
          // ignore
        }
      }
    } catch {
      // Fullscreen not supported
    }
  }, []);

  return (
    <div className="relative w-full group" ref={containerRef}>
      {/* 16:9 aspect ratio container — hardcoded to prevent CLS */}
      <div
        className="relative w-full overflow-hidden rounded-xl bg-black shadow-course"
        style={{ aspectRatio: '16 / 9' }}
      >
        {!playerMounted ? (
          /* ── Facade thumbnail ── */
          <button
            onClick={handlePlay}
            className="absolute inset-0 w-full h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DC572]"
            aria-label="Play video"
          >
            <img
              src={thumbnailUrl}
              alt="Course video thumbnail"
              className="w-full h-full object-cover"
              width={800}
              height={450}
              loading="eager"
              fetchPriority="high"
            />
            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity group-hover:opacity-90" />

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative flex items-center justify-center">
                <div className="absolute w-20 h-20 rounded-full bg-white/20 animate-ping" />
                <div className="absolute w-24 h-24 rounded-full bg-white/8" />
                <div className="relative z-10 w-20 h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-2xl transition-transform duration-200 group-hover:scale-105 group-hover:bg-white">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-[#2DC572] ml-1">
                    <path d="M8 5.14v14l11-7-11-7z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Lesson counter badges (from design) */}
            <div className="absolute top-3 right-3 flex items-center gap-1">
              {[1, 2].map((n) => (
                <span
                  key={n}
                  className="w-7 h-7 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white text-xs font-bold"
                >
                  {n}
                </span>
              ))}
            </div>

            {/* Student count badge */}
            <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/55 backdrop-blur-sm rounded-full px-3 py-1.5">
              <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5 text-white">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="text-white text-xs font-medium">65 enrolled</span>
            </div>

            {/* Maximize button on thumbnail */}
            <div
              role="button"
              aria-label="Maximize"
              onClick={(e) => { e.stopPropagation(); handleMaximize(); }}
              className="absolute bottom-3 right-3 w-8 h-8 rounded-lg bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-black/70 transition-colors"
            >
              <MaximizeIcon />
            </div>
          </button>
        ) : (
          /* ── Live iframe — only mounted on click ── */
          <>
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
              title="Course Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
            {/* Overlay controls when player is active */}
            <div className="absolute bottom-2 right-2 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <button
                onClick={handleMaximize}
                aria-label="Toggle fullscreen"
                className="w-8 h-8 rounded-lg bg-black/60 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-black/80 transition-colors"
              >
                <MaximizeIcon />
              </button>
            </div>
          </>
        )}
      </div>

      {/* Wide / Compact toggle — desktop only, sits just below the video */}
      <div className="hidden lg:flex justify-end mt-2 pr-1">
        <button
          onClick={toggleWide}
          className="flex items-center gap-1.5 text-xs font-medium text-[#94A3B8] hover:text-[#2DC572] transition-colors duration-150"
          aria-label={isWide ? 'Compact view' : 'Wide view'}
        >
          {isWide ? (
            <>
              <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5">
                <path d="M4 14h6v6M14 4h6v6M4 10h6V4M14 20h6v-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Compact
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5">
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Wide
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function MaximizeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white">
      <path
        d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
