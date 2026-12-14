import mongoose, { Schema, Document } from 'mongoose';

export interface IJob extends Document {
  title: string;
  slug: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  fullDescription: string;
  requirements: string[];
  active: boolean;
  order: number;
}

const JobSchema: Schema = new Schema({
  title: { type: String, required: true },
  // The public URL segment: /careers/<slug>. Generated from the title on first
  // save and then left alone, so renaming a role in the admin does not silently
  // break a live job URL that has already been shared or indexed.
  slug: { type: String, unique: true, index: true },
  department: { type: String, required: true },
  location: { type: String, required: true },
  type: { type: String, required: true, default: 'Full-Time' },
  experience: { type: String, required: true },
  description: { type: String, required: true },
  fullDescription: { type: String, required: true },
  requirements: { type: [String], default: [] },
  active: { type: Boolean, default: true },
  order: { type: Number, default: 0 }
}, {
  timestamps: true
});

/** "Site Supervisor (Mumbai)" -> "site-supervisor-mumbai" */
export function slugifyJobTitle(title: string): string {
  return String(title)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'job';
}

// Fill the slug on create, and on an update that cleared it. A collision gets a
// numeric suffix rather than failing the save, because two roles can legitimately
// share a title.
// Mongoose accepts a promise-returning hook, so there is no next() callback to
// type here.
JobSchema.pre('validate', async function () {
  const doc = this as unknown as IJob;
  if (doc.slug) return;
  const base = slugifyJobTitle(doc.title);
  let candidate = base;
  let n = 2;
  const Model = mongoose.model<IJob>('Job');
  // eslint-disable-next-line no-await-in-loop
  while (await Model.exists({ slug: candidate, _id: { $ne: doc._id } })) {
    candidate = `${base}-${n++}`;
  }
  doc.slug = candidate;
});

export default mongoose.model<IJob>('Job', JobSchema);
