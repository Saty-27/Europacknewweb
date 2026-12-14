'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';

/**
 * Full-screen player for the card's videos.
 *
 * A 16:9 frame inside a phone-width tile is roughly 160 pixels tall, which is
 * too small to actually watch anything — so a tap opens here instead, filling
 * the screen with the video centred on a black field.
 *
 * `playsinline` is set so iOS plays it inside this overlay rather than
 * handing off to its own native player, which would close the card behind it.
 */
export default function VideoLightbox({
  youtubeId,
  title,
  onClose,
}: {
  youtubeId: string | null;
  title?: string;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!youtubeId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [youtubeId, onClose]);

  if (!youtubeId) return null;

  return (
    <div
      className="fixed inset-0 z-[120] bg-black flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Video'}
    >
      <div className="flex items-center justify-between gap-3 px-4 py-3 shrink-0">
        <p className="text-white/90 text-[13.5px] font-bold truncate">{title}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="w-10 h-10 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 transition shrink-0"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 grid place-items-center px-2 pb-4 min-h-0">
        <div className="w-full max-w-[1100px] aspect-video max-h-full">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&playsinline=1&rel=0`}
            title={title || 'Video'}
            className="w-full h-full rounded-xl"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
