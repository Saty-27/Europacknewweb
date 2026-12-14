import mongoose, { Schema, Document } from 'mongoose';

/**
 * One row per share link minted from the presentation library.
 *
 * The library holds customer decks, so the useful question is not just how
 * many links exist but **which deck went out, when, and by whom**. Every
 * share already funnels through one place — createLink in pptController —
 * so a single hook there catches all of them: the admin library, and the
 * QR viewer's scoped endpoint.
 *
 * `openedCount` is incremented when a minted link is actually used, which
 * is a different fact from the share and worth keeping apart: a deck shared
 * once and opened forty times is a different story from one shared forty
 * times and never read.
 */
export interface IPptShare extends Document {
  path: string;
  name: string;
  kind: 'file' | 'folder';
  disposition: 'inline' | 'attachment';
  /** 'admin' when a signed-in user minted it, 'qr-viewer' from the card. */
  source: string;
  sharedByEmail: string;
  ip: string;
  userAgent: string;
  openedCount: number;
  lastOpenedAt: Date | null;
}

const PptShareSchema: Schema = new Schema(
  {
    path: { type: String, required: true, index: true },
    name: { type: String, default: '' },
    kind: { type: String, enum: ['file', 'folder'], default: 'file' },
    disposition: { type: String, enum: ['inline', 'attachment'], default: 'inline' },
    source: { type: String, default: 'admin', index: true },
    sharedByEmail: { type: String, default: '' },
    ip: { type: String, default: '' },
    userAgent: { type: String, default: '' },
    openedCount: { type: Number, default: 0 },
    lastOpenedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

// The audit view sorts by recency and groups by path.
PptShareSchema.index({ createdAt: -1 });

export default mongoose.model<IPptShare>('PptShare', PptShareSchema);
