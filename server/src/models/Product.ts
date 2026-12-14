import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  title: string;
  /**
   * 'catalog' rows mirror an entry in the client's productsData.ts and exist
   * so the admin panel can edit it. 'cms' rows are standalone products that
   * live only here. The distinction matters because a catalog row is an
   * OVERLAY: deleting it restores the file's version rather than removing
   * the page, and the page keeps working if this collection is empty.
   */
  source: 'catalog' | 'cms';
  /** Sub-category heading inside the category, for catalog rows. */
  subCategory: string;
  /** SEO overrides for catalog rows; blank means use the file's value. */
  seoTitle: string;
  h1: string;
  subTitle: string;
  /** The typed spec table (dimensions, timber, loads…) as key/value pairs. */
  specTable: { key: string; value: string }[];
  description: string;
  content: string; // Rich text content for the product page
  image: string;
  gallery: string[]; // Multiple images support
  slug: string;
  features: string[];
  specifications: { key: string; value: string }[];
  category: string;
  parentProduct: mongoose.Types.ObjectId | null; // Self-reference for sub-products
  active: boolean;
  isFeatured: boolean;
  order: number;
}

const ProductSchema: Schema = new Schema({
  title: { type: String, required: true },
  source: { type: String, enum: ['catalog', 'cms'], default: 'cms', index: true },
  subCategory: { type: String, default: '' },
  seoTitle: { type: String, default: '' },
  h1: { type: String, default: '' },
  subTitle: { type: String, default: '' },
  specTable: [{ key: { type: String }, value: { type: String } }],
  slug: { type: String, required: true, unique: true },
  description: { type: String, default: '' },
  content: { type: String },
  image: { type: String, default: '' },
  gallery: { type: [String], default: [] },
  category: { 
    type: String, 
    default: 'General'
  },
  parentProduct: { type: Schema.Types.ObjectId, ref: 'Product', default: null },
  features: { type: [String], default: [] },
  specifications: [{
    key: { type: String },
    value: { type: String }
  }],
  active: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  order: { type: Number, default: 0 }
}, {
  timestamps: true
});

export default mongoose.model<IProduct>('Product', ProductSchema);

