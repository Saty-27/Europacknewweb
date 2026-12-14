import mongoose, { Schema, Document } from 'mongoose';

/**
 * A shareable profile behind a QR code.
 *
 * One device edits it at /qr-code-maker, another displays it at
 * /qr-code-viewer, and the viewer updates the moment the maker publishes —
 * see the socket broadcast in qrProfileController.
 *
 * `version` is what makes that work without the viewer polling the whole
 * document: it increments on every publish, so a viewer that hears a version
 * higher than its own knows to refetch, and one that reconnects after a
 * network drop can tell whether it missed anything.
 */

export interface IQrLink {
  label: string;
  url: string;
  /** Lets the UI pick an icon without guessing from the URL. */
  kind: string;
}

export interface IQrVideo {
  title: string;
  youtubeId: string;
}

export interface IQrProduct {
  title: string;
  /** A path on this site, or an absolute URL elsewhere. */
  url: string;
  image?: string;
  description?: string;
}

export interface IQrProfile extends Document {
  slug: string;
  title: string;
  headline: string;
  logo: string;
  links: IQrLink[];
  videos: IQrVideo[];
  products: IQrProduct[];
  /**
   * Presentations are OFF by default and must be switched on deliberately.
   * The library behind /api/ppt holds customer-confidential decks, so a viewer
   * must never reach it because somebody forgot to turn something off.
   */
  showPresentations: boolean;
  /** When set, the viewer's presentation browser opens inside this folder only. */
  presentationFolder: string;
  active: boolean;
  version: number;
  publishedAt: Date;
}

const LinkSchema = new Schema<IQrLink>(
  { label: { type: String, required: true }, url: { type: String, required: true }, kind: { type: String, default: 'link' } },
  { _id: false }
);
const VideoSchema = new Schema<IQrVideo>(
  { title: { type: String, required: true }, youtubeId: { type: String, required: true } },
  { _id: false }
);
const ProductSchema = new Schema<IQrProduct>(
  {
    title: { type: String, required: true },
    url: { type: String, required: true },
    image: { type: String, default: '' },
    description: { type: String, default: '' },
  },
  { _id: false }
);

const QrProfileSchema: Schema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true, default: 'Europack' },
    headline: { type: String, default: '' },
    logo: { type: String, default: '/images/logo/EuropackLogo.png' },
    links: { type: [LinkSchema], default: [] },
    videos: { type: [VideoSchema], default: [] },
    products: { type: [ProductSchema], default: [] },
    showPresentations: { type: Boolean, default: false },
    presentationFolder: { type: String, default: '' },
    active: { type: Boolean, default: true },
    version: { type: Number, default: 1 },
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model<IQrProfile>('QrProfile', QrProfileSchema);
