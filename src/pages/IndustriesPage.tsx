import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { INDUSTRIES } from '../data/siteData';
import { useRouter, usePageSEO } from '../lib/router';
import { Breadcrumbs } from '../components/Layout';
import { BoomDivider, EditorialImage } from '../components/Graphics';

export function IndustriesPage() {
  usePageSEO(
    'Industries We Support — Construction, Manufacturing & Infrastructure',
    'Discover how Kestrel Lifting adapts crane rental and heavy lifting support across construction, manufacturing, infrastructure, warehousing, engineering, and equipment relocation.'
  );
  const { navigate } = useRouter();

  return (
    <div className="pt-24 bg-[#E7E0D4]">
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-8 pb-14">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Industries' }]} />

        <div className="mt-10 grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C]">
              SECTOR EXPERTISE · 06 ENVIRONMENTS
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] leading-[1.03] text-[#462D4A]">
              One Lifting Partner.{' '}
              <span className="italic text-[#755179]">Multiple Project Environments.</span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-base text-[#4A412D] leading-relaxed">
              Every sector brings unique ground conditions, operational schedules, and clearance profiles. We structure crane rental around your working environment.
            </p>
          </div>
        </div>
      </section>

      <BoomDivider tone="light" angleLabel="INDUSTRY CAPABILITIES · EDITORIAL INDEX" />

      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-14 lg:py-20 space-y-20 lg:space-y-28">
        {INDUSTRIES.map((ind, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <article
              key={ind.id}
              className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center"
            >
              <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : ''}`}>
                <div
                  className={`relative border border-[#B69E6E]/50 ${
                    idx % 2 === 0
                      ? 'aspect-[16/10] clip-boom-tr'
                      : 'aspect-[4/3] clip-boom-bl'
                  }`}
                >
                  <EditorialImage
                    src={ind.image}
                    alt={ind.imageAlt}
                    className="w-full h-full"
                  />
                  <span className="absolute top-5 left-5 font-display text-5xl text-[#F2EDE5] drop-shadow leading-none">
                    {ind.number}
                  </span>
                </div>
              </div>

              <div className={`lg:col-span-5 space-y-5 ${isReversed ? 'lg:order-1' : ''}`}>
                <p className="font-mono-tech text-xs tracking-[0.15em] text-[#7C6E4C]">
                  SECTOR {ind.number}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl text-[#462D4A] leading-tight">
                  {ind.title}
                </h2>
                <p className="text-base text-[#27211C]/85 leading-relaxed">
                  {ind.fullDesc}
                </p>

                <div className="pt-2 border-t border-[#D4C09C]">
                  <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[#7C6E4C] mb-3">
                    COMMON LIFTING SCOPES
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#4A412D]">
                    {ind.typicalLifts.map((lift) => (
                      <li key={lift} className="flex items-start gap-2">
                        <span className="text-[#B69E6E]" aria-hidden="true">—</span>
                        <span>{lift}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => navigate(`/services/${ind.relatedServiceSlug}`)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#755179] hover:text-[#462D4A] cursor-pointer"
                  >
                    <span>Related Crane Service</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/quote')}
                    className="inline-flex items-center gap-2 bg-[#755179] hover:bg-[#5E3F62] text-[#F2EDE5] px-5 py-2.5 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>Discuss Sector Project</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#D4C09C]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
