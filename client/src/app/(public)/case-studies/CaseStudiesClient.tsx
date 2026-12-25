'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import SubPageHero from '@/components/shared/SubPageHero';
import { CASE_STUDIES } from '@/data/caseStudies';

/**
 * The index of the case studies.
 *
 * This page used to be a "Documentation Under Refinement" placeholder while
 * eleven finished case studies sat live on the site with nothing linking to
 * them. They were reachable only through sitemap.xml.
 */
export default function CaseStudiesClient() {
  return (
    <main>
      <SubPageHero
        badge="Engineering Excellence"
        title="Engineering Archive"
        subtitle="How we packed real consignments: the materials, the sequence and the securing, documented from our own job photographs."
        bgImage="/images/banners/4.png"
      />

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-slate-500 text-lg leading-relaxed max-w-3xl mb-12 font-medium">
            {CASE_STUDIES.length} documented projects across heavy engineering, energy, automotive and
            electronics — each one written from the photographs and packing lists of the job itself.
          </p>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {CASE_STUDIES.map((study) => (
              <Link
                key={study.path}
                href={study.path}
                className="group flex flex-col overflow-hidden rounded-2xl border-2 border-slate-100 bg-white transition-all hover:border-[#FF6600] hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <Image
                    src={study.image}
                    alt={study.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-lg font-black leading-snug tracking-tight text-[#1A1F2C] group-hover:text-[#FF6600] transition-colors">
                    {study.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-500">{study.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#FF6600]">
                    Read the case study
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap gap-6">
            <Link
              href="/quote"
              className="px-10 py-4 bg-[#1A1F2C] text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-[#FF6600] transition-all shadow-xl"
            >
              Discuss your consignment
            </Link>
            <Link
              href="/products"
              className="px-10 py-4 bg-white border-2 border-slate-100 text-slate-900 rounded-2xl font-black uppercase tracking-widest text-xs hover:border-[#FF6600] transition-all"
            >
              Explore Products <ArrowRight size={16} className="inline ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
