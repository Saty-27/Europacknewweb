'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * A QR code with the Europack mark in the middle.
 *
 * The logo sits in a punched-out quiet square rather than simply on top of the
 * modules. A QR code carries Reed-Solomon error correction, so a covered patch
 * is recoverable — but only up to the level the code was generated at. We ask
 * for level H (about 30% recoverable) and keep the cut-out to roughly 22% of
 * the width, which leaves headroom. Drop either of those and the code starts
 * failing on exactly the cheap phone cameras it needs to work on.
 */
export default function QrCanvas({
  value,
  logo = '/images/logo/EuropackLogo.png',
  size = 320,
  className = '',
}: {
  value: string;
  logo?: string;
  size?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const canvas = canvasRef.current;
      if (!canvas || !value) return;
      try {
        const QRCode = (await import('qrcode')).default;
        if (cancelled) return;

        // Render at 2x for a crisp code on retina screens and when printed.
        const px = size * 2;
        await QRCode.toCanvas(canvas, value, {
          width: px,
          margin: 2,
          errorCorrectionLevel: 'H',
          color: { dark: '#1A1F2C', light: '#FFFFFF' },
        });

        const ctx = canvas.getContext('2d');
        if (!ctx || cancelled) return;

        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          if (cancelled) return;

          // The Europack mark is a wide wordmark, not a square. Fitting it to
          // a square cut-out would squash it, so the drawn box follows the
          // image's own ratio and the covered AREA is what stays bounded —
          // about 5% of the code, well inside what level H can reconstruct.
          const ratio = img.width && img.height ? img.width / img.height : 1;
          const maxW = px * 0.30;
          const maxH = px * 0.30;
          let w = maxW;
          let h = w / ratio;
          if (h > maxH) {
            h = maxH;
            w = h * ratio;
          }
          const bx = (px - w) / 2;
          const by = (px - h) / 2;

          const pad = Math.round(Math.min(w, h) * 0.22);
          const r = Math.round(Math.min(w, h) * 0.3);
          // White rounded plate, so the mark reads cleanly against the modules.
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.roundRect(bx - pad, by - pad, w + pad * 2, h + pad * 2, r);
          ctx.fill();
          ctx.drawImage(img, bx, by, w, h);
        };
        img.onerror = () => {
          // No logo is fine; a QR code that will not render is not.
        };
        img.src = logo;
      } catch {
        if (!cancelled) setError(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [value, logo, size]);

  if (error) {
    return (
      <div
        className={`flex items-center justify-center rounded-2xl bg-slate-100 text-slate-500 text-sm p-6 text-center ${className}`}
        style={{ width: size, height: size }}
      >
        Could not render the QR code
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      width={size * 2}
      height={size * 2}
      style={{ width: size, height: size }}
      className={`rounded-2xl ${className}`}
      aria-label={`QR code linking to ${value}`}
      role="img"
    />
  );
}
