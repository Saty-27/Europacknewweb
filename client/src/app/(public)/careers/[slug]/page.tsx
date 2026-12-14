import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { fetchAPI } from '@/lib/api';

/**
 * One page per open role, at /careers/<slug>.
 *
 * Jobs were already dynamic in the admin, but every role lived behind an
 * accordion on /careers — so Google saw one page for all of them and could
 * index none individually. A job needs its own URL to appear in Google's jobs
 * index at all, and that index is a separate, far less contested surface than
 * ordinary web results.
 *
 * The page is rendered on demand and revalidated, so posting or deactivating a
 * role in the admin shows up on the site, and in the sitemap, without a rebuild.
 * A role that is deleted or deactivated 404s here because the API only serves
 * active ones.
 */
export const revalidate = 300;
export const dynamicParams = true;

interface Job {
  _id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  fullDescription: string;
  requirements: string[];
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

async function getJob(slug: string): Promise<Job | null> {
  try {
    const res = await fetchAPI(`/jobs/slug/${encodeURIComponent(slug)}`);
    return res?.success && res.job ? (res.job as Job) : null;
  } catch {
    return null;
  }
}

export async function generateStaticParams() {
  try {
    const res = await fetchAPI('/jobs?active=true');
    return (res?.jobs ?? [])
      .filter((j: Job) => j.slug)
      .map((j: Job) => ({ slug: j.slug }));
  } catch {
    // An API that is down at build time must not fail the build — these pages
    // render on demand instead.
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJob(slug);
  if (!job) {
    return { title: 'Role not found | Europack Careers', robots: { index: false, follow: true } };
  }
  const title = `${job.title} — ${job.location} | Careers at Europack`;
  const description =
    job.description?.slice(0, 160) ||
    `${job.title} at Europack, ${job.location}. ${job.type}, ${job.experience}. Apply online.`;
  return {
    title,
    description,
    alternates: { canonical: `https://europackindia.com/careers/${job.slug}` },
    openGraph: { title, description, url: `https://europackindia.com/careers/${job.slug}`, type: 'article' },
  };
}

/** Google reads JobPosting to list a role in its jobs index. */
function jobPostingLd(job: Job) {
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.fullDescription || job.description,
    datePosted: job.createdAt ?? undefined,
    employmentType: (job.type || 'Full-Time').toUpperCase().replace(/[^A-Z]/g, '_'),
    hiringOrganization: {
      '@type': 'Organization',
      name: 'Europack',
      sameAs: 'https://europackindia.com',
      logo: 'https://europackindia.com/images/logo/EuropackLogo.png',
    },
    jobLocation: job.location.split(',').map((city) => ({
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: city.trim(),
        addressCountry: 'IN',
      },
    })),
    industry: 'Industrial Packaging',
    occupationalCategory: job.department,
    experienceRequirements: job.experience,
    url: `https://europackindia.com/careers/${job.slug}`,
    // No baseSalary and no validThrough: we hold neither, and Google would
    // rather have the field absent than a figure we invented.
  };
}

export default async function JobPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = await getJob(slug);
  if (!job) notFound();

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://europackindia.com' },
      { '@type': 'ListItem', position: 2, name: 'Careers', item: 'https://europackindia.com/careers' },
      { '@type': 'ListItem', position: 3, name: job.title, item: `https://europackindia.com/careers/${job.slug}` },
    ],
  };

  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingLd(job)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <div className="max-w-4xl mx-auto px-6 pt-32 pb-24">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
          <Link href="/" className="hover:text-[#FF6600]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/careers" className="hover:text-[#FF6600]">Careers</Link>
          <span className="mx-2">/</span>
          <span className="text-slate-800">{job.title}</span>
        </nav>

        <div className="flex flex-wrap gap-2 mb-5">
          <span className="px-3 py-1 rounded-full bg-orange-50 text-[#FF6600] text-xs font-bold tracking-wider uppercase">
            {job.department}
          </span>
          <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold tracking-wider uppercase">
            {job.type}
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-5">{job.title}</h1>

        <dl className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-600 mb-10 pb-10 border-b border-slate-100">
          <div><dt className="inline font-semibold text-slate-900">Location: </dt><dd className="inline">{job.location}</dd></div>
          <div><dt className="inline font-semibold text-slate-900">Department: </dt><dd className="inline">{job.department}</dd></div>
          <div><dt className="inline font-semibold text-slate-900">Experience: </dt><dd className="inline">{job.experience}</dd></div>
          <div><dt className="inline font-semibold text-slate-900">Type: </dt><dd className="inline">{job.type}</dd></div>
        </dl>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">About this role</h2>
          <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed whitespace-pre-line">
            {job.fullDescription || job.description}
          </div>
        </section>

        {job.requirements?.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">What we are looking for</h2>
            <ul className="space-y-3">
              {job.requirements.map((r, i) => (
                <li key={i} className="flex gap-3 text-slate-700 leading-relaxed">
                  <span aria-hidden="true" className="mt-2 w-1.5 h-1.5 rounded-full bg-[#FF6600] shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="rounded-3xl bg-slate-50 p-8 md:p-10">
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Apply for this role</h2>
          <p className="text-slate-600 mb-6 leading-relaxed">
            Send us your CV and tell us which role you are applying for. We read every application
            and reply to the ones we can take further.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href={`/contact?role=${encodeURIComponent(job.title)}`}
              className="inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-slate-900 text-white font-bold hover:bg-[#FF6600] transition-colors"
            >
              Apply Now
            </Link>
            <Link
              href="/careers"
              className="inline-flex items-center justify-center px-8 py-4 rounded-2xl border border-slate-200 text-slate-700 font-bold hover:border-slate-900 transition-colors"
            >
              See all open roles
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
