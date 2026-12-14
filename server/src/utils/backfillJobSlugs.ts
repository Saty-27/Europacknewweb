import Job, { slugifyJobTitle } from '../models/Job';

/**
 * Give every existing job a slug.
 *
 * Jobs predate the /careers/<slug> pages, so roles already in the database have
 * no slug and the pre-validate hook only fires when a document is saved. This
 * runs once at startup so a deploy backfills production without anyone having
 * to run a script by hand. It is a no-op on every subsequent boot.
 */
export async function backfillJobSlugs(): Promise<void> {
  try {
    const missing = await Job.find({
      $or: [{ slug: { $exists: false } }, { slug: null }, { slug: '' }],
    });
    if (missing.length === 0) return;

    const taken = new Set(
      (await Job.find({ slug: { $nin: [null, ''] } }).select('slug')).map((j) => j.slug)
    );

    for (const job of missing) {
      const base = slugifyJobTitle(job.title);
      let candidate = base;
      let n = 2;
      while (taken.has(candidate)) candidate = `${base}-${n++}`;
      taken.add(candidate);
      // updateOne rather than save(), so this cannot trip validation on a legacy
      // row that is missing some other required field.
      await Job.updateOne({ _id: job._id }, { $set: { slug: candidate } });
      console.log(`[jobs] slug backfilled: "${job.title}" -> /careers/${candidate}`);
    }
    console.log(`[jobs] ${missing.length} slug(s) backfilled`);
  } catch (err) {
    // Never let a migration stop the server booting.
    console.error('[jobs] slug backfill failed', err);
  }
}
