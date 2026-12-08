import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { useRouter, usePageSEO } from '../lib/router';
import { Breadcrumbs } from '../components/Layout';
import { BoomDivider, EditorialImage, ServiceLineIcon } from '../components/Graphics';

export function ServicesOverviewPage() {
  usePageSEO(
    'Crane Rental Services — Eight Heavy Lifting Disciplines',
    'Explore all eight crane rental and heavy lifting services provided by Kestrel Lifting for construction, industrial machinery, structural installation, warehousing, and infrastructure.'
  );
  const { navigate } = useRouter();

  return (
    <div className="pt-24 bg-[#E7E0D4]">
      {/* Header Band */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-8 pb-14">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Crane Services' }]} />

        <div className="mt-10 grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C]">
              SERVICES OVERVIEW · 01 — 08
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.9rem] leading-[1.03] text-[#462D4A]">
              Engineered Crane Rental Across Eight Lifting Disciplines.
            </h1>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <p className="text-base text-[#4A412D] leading-relaxed">
              Each lifting requirement carries distinct site geometry, access constraints, and staging priorities. Explore our eight core crane rental services below or request a tailored quotation.
            </p>
            <button
              type="button"
              onClick={() => navigate('/quote')}
              className="inline-flex items-center gap-2.5 bg-[#755179] hover:bg-[#5E3F62] text-[#F2EDE5] px-6 py-3 text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Request a Project Quote</span>
              <ArrowRight className="w-4 h-4 text-[#D4C09C]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Quick Jump Index */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 border-t border-b border-[#B69E6E]/50 py-5">
          {SERVICES.map((svc) => (
            <button
              key={svc.slug}
              type="button"
              onClick={() => navigate(`/services/${svc.slug}`)}
              className="text-left group flex items-baseline gap-2.5 py-1.5 cursor-pointer"
            >
              <span className="font-mono-tech text-xs text-[#B69E6E]">{svc.number}</span>
              <span className="text-xs sm:text-sm font-medium text-[#27211C] group-hover:text-[#755179] transition-colors truncate">
                {svc.shortTitle}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Alternating Editorial Service Bands */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pb-24 space-y-16 lg:space-y-24">
        {SERVICES.map((svc, idx) => {
          const reversed = idx % 2 === 1;
          const clip = idx % 3 === 0 ? 'clip-boom-tr' : idx % 3 === 1 ? 'clip-boom-bl' : 'clip-boom-chamfer';

          return (
            <article
              key={svc.slug}
              className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-[#D4C09C] pt-12"
            >
              <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                <div className={`relative aspect-[16/10] ${clip} border border-[#B69E6E]/45`}>
                  <EditorialImage
                    src={svc.image}
                    alt={svc.imageAlt}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 left-4 bg-[#2C1B30]/85 text-[#D4C09C] px-3 py-1 font-mono-tech text-xs tracking-wider">
                    {svc.number} · {svc.diagramLabel.split('·')[0].trim()}
                  </span>
                </div>
              </div>

              <div className={`lg:col-span-6 space-y-5 ${reversed ? 'lg:order-1' : ''}`}>
                <div className="flex items-center gap-3 text-[#755179]">
                  <ServiceLineIcon type={svc.icon} className="w-5 h-5" />
                  <span className="font-mono-tech text-xs tracking-[0.15em] text-[#7C6E4C]">
                    SERVICE {svc.number}
                  </span>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl text-[#462D4A] leading-tight">
                  {svc.title}
                </h2>

                <p className="text-base text-[#27211C]/85 leading-relaxed">
                  {svc.summary}
                </p>

                <p className="text-sm text-[#4A412D] leading-relaxed">
                  {svc.introduction}
                </p>

                <div className="pt-2">
                  <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[#7C6E4C] mb-2.5">
                    TYPICAL PROJECT APPLICATIONS
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs sm:text-sm text-[#4A412D]">
                    {svc.applications.map((app) => (
                      <li key={app} className="flex items-start gap-2">
                        <span className="text-[#B69E6E]" aria-hidden="true">—</span>
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => navigate(`/services/${svc.slug}`)}
                    className="inline-flex items-center gap-2 bg-[#755179] hover:bg-[#5E3F62] text-[#F2EDE5] px-6 py-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Explore {svc.shortTitle}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#D4C09C]" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/quote', { preselectedService: svc.title })}
                    className="inline-flex items-center gap-2 border border-[#7C6E4C]/55 hover:border-[#755179] text-[#27211C] px-5 py-3 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                  >
                    <span>Request Quote</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <BoomDivider tone="light" angleLabel="TAILORED LIFTING QUOTATION" />

      {/* Closing Banner */}
      <section className="bg-[#462D4A] text-[#F2EDE5] py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl">
              Not sure which crane arrangement fits your site?
            </h2>
            <p className="text-sm text-[#E7E0D4]/85 mt-2 max-w-xl">
              Share your load description, location, and schedule. Our coordination team will walk through practical lifting options with you.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/quote')}
            className="inline-flex items-center gap-3 bg-[#B69E6E] hover:bg-[#D4C09C] text-[#27211C] px-7 py-4 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Share Your Lifting Requirement</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
