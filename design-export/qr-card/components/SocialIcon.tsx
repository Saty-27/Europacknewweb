'use client';

import type React from 'react';

/**
 * Channel marks for the QR card.
 *
 * These are the platforms' actual glyph shapes, filled, rather than generic
 * outline pictograms. At 24px a person recognises WhatsApp or Instagram by
 * its silhouette, not by reading a label — a generic speech bubble or camera
 * outline simply does not read as the brand, which is what made the earlier
 * row look like clip art.
 *
 * Using a platform's mark to link to your own account on it is ordinary
 * practice; the marks remain the property of their owners.
 */

type IconProps = { size?: number | string; color?: string };

const S = ({ size = 24, children }: { size: number | string; children: React.ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    {children}
  </svg>
);

function Website({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9.25" />
      <ellipse cx="12" cy="12" rx="4" ry="9.25" />
      <path d="M2.9 8.8h18.2M2.9 15.2h18.2" strokeLinecap="round" />
    </svg>
  );
}

function WhatsApp({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <span style={{ color, display: 'inline-flex' }}>
      <S size={size}>
        <path d="M.06 24l1.69-6.16A11.87 11.87 0 0 1 .16 11.9C.16 5.34 5.5 0 12.06 0a11.8 11.8 0 0 1 8.4 3.49 11.8 11.8 0 0 1 3.48 8.41c0 6.56-5.34 11.9-11.9 11.9h-.01a11.9 11.9 0 0 1-5.68-1.45L.06 24zm6.6-3.8l.36.22a9.86 9.86 0 0 0 5.03 1.38h.01c5.45 0 9.88-4.43 9.88-9.89a9.83 9.83 0 0 0-2.89-6.99 9.82 9.82 0 0 0-6.99-2.9c-5.45 0-9.88 4.44-9.89 9.89a9.86 9.86 0 0 0 1.51 5.26l.24.38-1 3.65 3.74-.99z" />
        <path d="M9.3 6.92c-.23-.5-.46-.51-.67-.52h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.42.25-.69.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35-.3-.15-1.76-.87-2.03-.97-.28-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.18.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.6.14-.14.3-.35.44-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2z" />
      </S>
    </span>
  );
}

function YouTube({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <span style={{ color, display: 'inline-flex' }}>
      <S size={size}>
        <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.2C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.87.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
      </S>
    </span>
  );
}

function LinkedIn({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <span style={{ color, display: 'inline-flex' }}>
      <S size={size}>
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
      </S>
    </span>
  );
}

function Instagram({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <span style={{ color, display: 'inline-flex' }}>
      <S size={size}>
        <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.06 1.17-.26 1.8-.42 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.07.36-2.24.41-1.27.06-1.65.07-4.86.07s-3.59-.01-4.86-.07c-1.17-.06-1.82-.26-2.24-.42-.57-.22-.96-.48-1.38-.9-.42-.42-.69-.82-.9-1.38-.17-.42-.36-1.07-.42-2.24-.05-1.26-.06-1.65-.06-4.84s.01-3.59.06-4.86c.06-1.17.25-1.81.42-2.23.21-.57.48-.96.9-1.38.42-.42.81-.69 1.38-.9.42-.17 1.05-.36 2.22-.42C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.13 1.38A5.88 5.88 0 0 0 .63 4.14c-.3.77-.5 1.64-.56 2.91C.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.28.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13.67.67 1.34 1.08 2.13 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.28-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.63.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.28-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63c-.76-.3-1.63-.5-2.91-.56C15.67.01 15.26 0 12 0z" />
        <path d="M12 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8z" />
        <circle cx="18.41" cy="5.59" r="1.44" />
      </S>
    </span>
  );
}

function Facebook({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <span style={{ color, display: 'inline-flex' }}>
      <S size={size}>
        <path d="M24 12.07C24 5.44 18.63.07 12 .07S0 5.44 0 12.07c0 5.99 4.39 10.95 10.13 11.85v-8.38H7.08v-3.47h3.05V9.43c0-3.01 1.79-4.67 4.53-4.67 1.31 0 2.69.24 2.69.24v2.95h-1.51c-1.49 0-1.96.93-1.96 1.87v2.25h3.33l-.53 3.47h-2.8v8.38C19.61 23.02 24 18.06 24 12.07z" />
      </S>
    </span>
  );
}

function Email({ size = 24, color = 'currentColor' }: IconProps) {
  // Stroked, not filled. The filled version needed an even-odd cutout for the
  // flap and rendered as a solid block when that did not take; an outline
  // envelope is unambiguous and matches the Website globe beside it.
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4.5" width="20" height="15" rx="2.5" />
      <path d="M2.8 6.6 12 13.2l9.2-6.6" />
    </svg>
  );
}

function Phone({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <span style={{ color, display: 'inline-flex' }}>
      <S size={size}>
        <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" />
      </S>
    </span>
  );
}

function Generic({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

type Glyph = React.ComponentType<IconProps>;

const MAP: Record<string, { Icon: Glyph; color: string }> = {
  website:   { Icon: Website,   color: '#F15A24' },
  whatsapp:  { Icon: WhatsApp,  color: '#25D366' },
  youtube:   { Icon: YouTube,   color: '#FF0000' },
  linkedin:  { Icon: LinkedIn,  color: '#0A66C2' },
  instagram: { Icon: Instagram, color: '#E1306C' },
  facebook:  { Icon: Facebook,  color: '#1877F2' },
  email:     { Icon: Email,     color: '#F15A24' },
  phone:     { Icon: Phone,     color: '#101827' },
  link:      { Icon: Generic,   color: '#788395' },
};

export default function SocialIcon({ kind, size = 26 }: { kind: string; size?: number }) {
  const { Icon, color } = MAP[kind] || MAP.link;
  return <Icon size={size} color={color} />;
}
