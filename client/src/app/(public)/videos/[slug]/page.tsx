import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { videos, getVideo, videoThumbnail, type VideoEntry } from '@/constants/videosData';

/**
 * A page per video, at /videos/<slug>.
 *
 * The library used to play videos in place, so every one of them shared a
 * single URL and none could be found on its own. More importantly, the detail
 * in the three process videos existed only as speech — unreadable to a search
 * engine and uncitable by an AI assistant. Here it is text, with the figures
 * intact and timestamps so any claim can be checked against the video.
 *
 * Three kinds of structured data are emitted, each doing a different job:
 *   VideoObject  — gets the video itself into video search with a thumbnail.
 *   HowTo        — describes the process as ordered steps.
 *   FAQPage      — the questions, answered in full in the markup.
 * None of them substitutes for the text; all three describe what is on the page.
 */
export const revalidate = 3600;

export function generateStaticParams() {
  return videos.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const v = getVideo(slug);
  if (!v) return { title: 'Video not found | Europack', robots: { index: false, follow: true } };
  return {
    title: v.metaTitle,
    description: v.metaDescription,
    alternates: { canonical: `https://europackindia.com/videos/${v.slug}` },
    openGraph: {
      title: v.metaTitle,
      description: v.metaDescription,
      url: `https://europackindia.com/videos/${v.slug}`,
      type: 'video.other',
      images: [videoThumbnail(v)],
    },
    // A library entry with no written process behind it stays out of the index
    // but keeps its links live. See the note on `indexable` in videosData.ts.
    ...(v.indexable ? {} : { robots: { index: false, follow: true } }),
  };
}

function schema(v: VideoEntry) {
  const url = `https://europackindia.com/videos/${v.slug}`;
  const graph: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: v.title,
      description: v.metaDescription,
      thumbnailUrl: [videoThumbnail(v)],
      uploadDate: v.uploadDate,
      duration: v.durationIso,
      contentUrl: `https://www.youtube.com/watch?v=${v.youtubeId}`,
      embedUrl: `https://www.youtube.com/embed/${v.youtubeId}`,
      url,
      publisher: {
        '@type': 'Organization',
        name: 'Europack',
        logo: { '@type': 'ImageObject', url: 'https://europackindia.com/images/logo/EuropackLogo.png' },
      },
    },
  ];

  if (v.steps?.length) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: v.title,
      description: v.intro ?? v.summary,
      // No totalTime, estimatedCost, tool or supply list: the video does not
      // state them and a guessed figure in schema is worse than an absent one.
      step: v.steps.map((s, i) => ({
        '@type': 'HowToStep',
        position: i + 1,
        name: s.title,
        text: s.body,
        url: `${url}#step-${i + 1}`,
      })),
    });
  }

  if (v.faq?.length) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: v.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  graph.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://europackindia.com' },
      { '@type': 'ListItem', position: 2, name: 'Videos', item: 'https://europackindia.com/videos' },
      { '@type': 'ListItem', position: 3, name: v.title, item: url },
    ],
  });

  return graph;
}

export default async function VideoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v = getVideo(slug);
  if (!v) notFound();

  return (
    <main className="bg-white">
      {schema(v).map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}

      <div className="max-w-4xl mx-auto px-6 pt-32 pb-24">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
          <Link href="/" className="hover:text-[#FF6600]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/videos" className="hover:text-[#FF6600]">Videos</Link>
          <span className="mx-2">/</span>
          <span className="text-slate-800">{v.title}</span>
        </nav>

        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6 leading-tight">{v.title}</h1>

        {v.intro && <p className="text-lg text-slate-600 leading-relaxed mb-10">{v.intro}</p>}

        {/*
          The iframe is loaded directly rather than behind a click-to-play
          poster. A crawler that executes no JavaScript still sees the embed,
          and the written process below does not depend on the video playing.
        */}
        <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl mb-14 bg-slate-900">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
            title={v.title}
            className="absolute inset-0 w-full h-full"
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {v.steps && v.steps.length > 0 && (
          <section className="mb-14">
            <h2 className="text-3xl font-black text-slate-900 mb-8 tracking-tight">The process, step by step</h2>
            <ol className="space-y-8">
              {v.steps.map((s, i) => (
                <li key={i} id={`step-${i + 1}`} className="flex gap-6">
                  <span
                    aria-hidden="true"
                    className="shrink-0 w-11 h-11 rounded-2xl bg-orange-50 text-[#FF6600] font-black flex items-center justify-center"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      {s.title}
                      <span className="ml-3 text-xs font-mono font-normal text-slate-400 align-middle">{s.time}</span>
                    </h3>
                    <p className="text-slate-600 leading-relaxed">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {v.specs && v.specs.length > 0 && (
          <section className="mb-14">
            <h2 className="text-3xl font-black text-slate-900 mb-6 tracking-tight">Specifications</h2>
            <p className="text-slate-500 text-sm mb-6">
              Every figure below is stated in the video above. Where a number is not given, we quote against your cargo
              rather than publish one that would be wrong for most jobs.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-slate-100">
              <table className="w-full text-left">
                <tbody>
                  {v.specs.map((s, i) => (
                    <tr key={i} className={i % 2 ? 'bg-slate-50/60' : 'bg-white'}>
                      <th scope="row" className="py-4 px-6 font-bold text-slate-900 align-top w-[38%] text-sm">
                        {s.label}
                      </th>
                      <td className="py-4 px-6 text-slate-600 text-sm leading-relaxed">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {v.benefits && v.benefits.length > 0 && (
          <section className="mb-14">
            <h2 className="text-3xl font-black text-slate-900 mb-6 tracking-tight">What this achieves</h2>
            <ul className="space-y-3">
              {v.benefits.map((b, i) => (
                <li key={i} className="flex gap-3 text-slate-700 leading-relaxed">
                  <span aria-hidden="true" className="mt-2 w-1.5 h-1.5 rounded-full bg-[#FF6600] shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {v.faq && v.faq.length > 0 && (
          <section className="mb-14">
            <h2 className="text-3xl font-black text-slate-900 mb-8 tracking-tight">Questions people ask</h2>
            {/*
              Answers are rendered open, in the markup, not revealed on click.
              A collapsed answer that is absent from the HTML is invisible to a
              crawler and to anything reading the page without a browser.
            */}
            <div className="space-y-8">
              {v.faq.map((f, i) => (
                <div key={i}>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{f.q}</h3>
                  <p className="text-slate-600 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {v.related && v.related.length > 0 && (
          <section className="rounded-3xl bg-slate-50 p-8 md:p-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-5">Related</h2>
            <ul className="flex flex-wrap gap-3 mb-8">
              {v.related.map((r) => (
                <li key={r.path}>
                  <Link
                    href={r.path}
                    className="inline-flex px-5 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold text-sm hover:border-[#FF6600] hover:text-[#FF6600] transition-colors"
                  >
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-slate-900 text-white font-bold hover:bg-[#FF6600] transition-colors"
            >
              Talk to a packaging engineer
            </Link>
          </section>
        )}
      </div>
    </main>
  );
}
