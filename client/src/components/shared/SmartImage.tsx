'use client';

import Image from 'next/image';

/**
 * A drop-in replacement for the raw `<img>` tags on the product pages.
 *
 * Why this exists rather than using next/image directly at each call site:
 *
 *  - These pages shipped 27 raw `<img>` tags and 4.1 MB of images, none of them
 *    optimised, none sized, none with intrinsic dimensions. Routing them through
 *    the Next image optimiser turns a 992 KB PNG into a 78 KB WebP and serves a
 *    card a card-sized file instead of a 1024px one. Measured on production:
 *    /images/banners/1.png is 992,360 bytes raw and 77,628 bytes through
 *    /_next/image at w=640.
 *
 *  - `next/image` THROWS on a remote host that is not in next.config's
 *    `remotePatterns`, and getImageUrl() returns absolute http(s) URLs for
 *    CMS-backed products. Rather than enumerate every host the CMS might ever
 *    serve from — and break a product page the day it changes — anything not
 *    local falls through to a plain `<img>`. Local `/images/...` paths are the
 *    whole catalog, so the optimiser still covers what matters.
 *
 * Every instance uses `fill`, so the parent must be positioned. Pass `sizes`
 * describing the rendered width: without it Next assumes 100vw and fetches a
 * far larger file than a grid card needs.
 */
export default function SmartImage({
  src,
  alt,
  className = '',
  sizes,
  priority = false,
  onError,
}: {
  src: string;
  alt: string;
  className?: string;
  /** CSS width of the rendered image, per breakpoint. Required in practice. */
  sizes: string;
  /** Set only on an above-the-fold hero. Everything else stays lazy. */
  priority?: boolean;
  onError?: React.ReactEventHandler<HTMLImageElement>;
}) {
  const isLocal = src.startsWith('/') && !src.startsWith('//');

  if (!isLocal) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onError={onError}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      priority={priority}
      onError={onError}
    />
  );
}
