import React from 'react';
import Link from 'next/link';
import { Play, ArrowRight } from 'lucide-react';
import SubPageHero from '@/components/shared/SubPageHero';
import { videos, videoThumbnail } from '@/constants/videosData';

/**
 * The library index.
 *
 * Cards link to each video's own page instead of swapping in a player. The old
 * behaviour kept every video on one URL, so nothing could be found or shared
 * individually, and the written detail behind the process videos had nowhere to
 * live. This is now a server component, so the links and titles are in the HTML
 * a crawler receives rather than appearing after hydration.
 */
export default function VideosPage() {
  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Europack video library',
    itemListElement: videos.map((v, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `https://europackindia.com/videos/${v.slug}`,
      name: v.title,
    })),
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
      <SubPageHero
        badge="Visual Demos"
        title="Video Gallery"
        subtitle="Factory tours, process demos, and customer testimonials from the Europack team."
        bgImage="/images/banners/banner_action.png"
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video) => (
              <Link
                key={video.slug}
                href={`/videos/${video.slug}`}
                className="group block rounded-[32px] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 bg-white border border-slate-100"
              >
                <div className="relative aspect-video">
                  <img
                    src={videoThumbnail(video)}
                    alt={video.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-[#1A1F2C]/40 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-[#FF6600] flex items-center justify-center shadow-2xl shadow-orange-500/50 group-hover:scale-110 transition-transform">
                      <Play size={24} fill="white" className="text-white ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-[#1A1F2C]/80 text-white text-[11px] font-black">
                    {video.duration}
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="font-black text-[#1A1F2C] leading-tight mb-1 group-hover:text-[#FF6600] transition-colors">
                    {video.title}
                  </h2>
                  <p className="text-sm text-slate-500">{video.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-slate-50 border-t border-slate-100 text-center">
        <p className="text-slate-500 mb-4">Want to see more of our work?</p>
        <Link href="/gallery" className="inline-flex items-center gap-2 bg-[#FF6600] text-white px-8 py-4 rounded-xl font-black uppercase text-[11px] tracking-widest hover:bg-[#e65c00] transition-colors">
          View Photo Gallery <ArrowRight size={14} />
        </Link>
      </section>
    </main>
  );
}
