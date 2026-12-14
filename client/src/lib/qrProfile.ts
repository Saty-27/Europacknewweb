'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { io, type Socket } from 'socket.io-client';
import { API_URL, fetchAPI } from '@/lib/api';

export interface QrLink { label: string; url: string; kind: string }
export interface QrVideo { title: string; youtubeId: string }
export interface QrProduct { title: string; url: string; image?: string; description?: string }

export interface QrProfile {
  slug: string;
  title: string;
  headline: string;
  logo: string;
  links: QrLink[];
  videos: QrVideo[];
  products: QrProduct[];
  showPresentations: boolean;
  presentationFolder: string;
  version: number;
  publishedAt: string;
}

export const DEFAULT_QR_SLUG = 'europack';

export const EMPTY_PROFILE: QrProfile = {
  slug: DEFAULT_QR_SLUG,
  title: 'Europack',
  headline: '',
  logo: '/images/logo/EuropackLogo.png',
  links: [],
  videos: [],
  products: [],
  showPresentations: false,
  presentationFolder: '',
  version: 0,
  publishedAt: '',
};

/**
 * Live profile for the viewer.
 *
 * Two mechanisms, deliberately. A socket gives the instant update when the
 * maker publishes on another device. A slow version poll sits behind it,
 * because a display left running for hours on a phone or a lobby screen will
 * drop its socket at some point — the tab sleeps, the wifi blips — and the
 * one thing this must never do is quietly show yesterday's content. The poll
 * asks for a single integer, so running it costs effectively nothing.
 */
export function useLiveQrProfile(slug: string = DEFAULT_QR_SLUG) {
  const [profile, setProfile] = useState<QrProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [justUpdated, setJustUpdated] = useState(false);
  const versionRef = useRef(0);

  const load = useCallback(
    async (announce = false) => {
      try {
        const res = await fetchAPI(`/qr/${slug}`);
        if (res?.success && res.profile) {
          const incoming = res.profile as QrProfile;
          const changed = incoming.version !== versionRef.current;
          versionRef.current = incoming.version;
          setProfile(incoming);
          if (announce && changed) {
            setJustUpdated(true);
            window.setTimeout(() => setJustUpdated(false), 2600);
          }
        }
      } catch {
        // Keep showing the last good copy rather than blanking the screen.
      } finally {
        setLoading(false);
      }
    },
    [slug]
  );

  useEffect(() => {
    load(false);
  }, [load]);

  // Socket: the instant path.
  //
  // Connected synchronously rather than behind an awaited dynamic import. With
  // an await, React's development double-mount can run the cleanup before the
  // import resolves, and the effect then returns without ever connecting —
  // leaving only the 20-second poll, which looks like "it works, slowly".
  useEffect(() => {
    const origin = API_URL.replace(/\/api\/?$/, '');
    let socket: Socket | null = null;

    try {
      // Polling first: it completes the handshake even where a direct
      // websocket upgrade is blocked (proxies, some corporate networks), and
      // socket.io upgrades itself afterwards when it can.
      socket = io(origin, { transports: ['polling', 'websocket'] });
      socket.on('qrProfileUpdated', (payload: { slug?: string; version?: number }) => {
        if (!payload?.slug || payload.slug === slug) load(true);
      });
    } catch {
      // The poll below is the guarantee; the socket is only the speed.
    }

    return () => {
      socket?.disconnect();
    };
  }, [slug, load]);

  // Poll: the safety net. One integer every 20 seconds.
  useEffect(() => {
    const id = window.setInterval(async () => {
      try {
        const res = await fetchAPI(`/qr/${slug}/version`);
        if (res?.success && typeof res.version === 'number' && res.version !== versionRef.current) {
          load(true);
        }
      } catch {
        /* offline; try again next tick */
      }
    }, 20000);
    return () => window.clearInterval(id);
  }, [slug, load]);

  return { profile, loading, justUpdated, reload: () => load(false) };
}
