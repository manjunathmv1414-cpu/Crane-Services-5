import React from 'react';
import { ArrowRight } from 'lucide-react';
import { EQUIPMENT_CATEGORIES } from '../data/siteData';
import { useRouter, usePageSEO } from '../lib/router';
import { Breadcrumbs } from '../components/Layout';
import { BoomDivider, EditorialImage } from '../components/Graphics';
import { EquipmentHotspotStage } from '../components/EquipmentHotspotStage';
import { RequirementForm } from '../components/RequirementForm';

export function EquipmentPage() {
  usePageSEO(
    'Crane Equipment & Lifting Configurations',
    'Explore crane categories and visualise how boom geometry, rigging, and site positioning align to your project. Equipment specifications are matched to verified project briefs.'
  );
  const { navigate } = useRouter();

  return (
    <div className="pt-24 bg-[#E7E0D4]">
      {/* Page Hero */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-8 pb-10">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Equipment' }]} />

        <div className="mt-10 grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C]">
              EQUIPMENT PERSPECTIVE
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.9rem] leading-[1.03] text-[#462D4A]">
              Equipment Matched to Load Geometry and Site Reality.
            </h1>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <p className="text-base text-[#4A412D] leading-relaxed">
              Rather than listing generic specifications detached from your site, we match crane type, boom reach, and rigging configuration directly to your confirmed load weights, operating radius, and ground access.
            </p>
            <p className="text-xs font-mono-tech text-[#7C6E4C]">
              NOTE: Verified capacities, load charts, and availability are provided per project brief.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive 3D Crane Hotspot Stage */}
      <EquipmentHotspotStage showHeader={false} />

      <BoomDivider tone="light" angleLabel="CRANE CATEGORIES · OVERVIEW" />

      {/* Equipment Categories Editorial Showcase */}
      <section className="bg-[#F2EDE5] py-20 lg:py-28 border-t border-[#D4C09C]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mb-14">
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C] mb-2">
              EQUIPMENT CATEGORIES
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#462D4A]">
              Crane Configurations by Project Application
            </h2>
          </div>

          <div className="space-y-12">
            {EQUIPMENT_CATEGORIES.map((cat, idx) => (
              <article
                key={cat.number}
                className="grid lg:grid-cols-12 gap-8 items-center border-t border-[#D4C09C] pt-10"
              >
                <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[16/10] border border-[#B69E6E]/50 clip-boom-tr">
                    <EditorialImage
                      src={cat.image}
                      alt={cat.imageAlt}
                      className="w-full h-full"
                    />
                  </div>
                </div>
                <div className={`lg:col-span-7 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono-tech text-xs text-[#7C6E4C]">
                      {cat.suitability}
                    </span>
                    <span className="font-display text-4xl text-[#B69E6E]">{cat.number}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#462D4A]">
                    {cat.name}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4A412D] leading-relaxed">
                    {cat.description}
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#27211C] pt-1">
                    {cat.keyApplications.map((app) => (
                      <li key={app} className="flex items-start gap-2.5">
                        <span className="text-[#B69E6E]" aria-hidden="true">—</span>
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => navigate('#equipment-enquiry')}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#755179] hover:text-[#462D4A] cursor-pointer"
                    >
                      <span>Enquire About This Category</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Enquiry Form */}
      <section id="equipment-enquiry" className="bg-[#E7E0D4] py-20 lg:py-24 border-t border-[#D4C09C]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C]">
              TECHNICAL SPECIFICATION ENQUIRY
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#462D4A]">
              Discuss Equipment Availability &amp; Selection
            </h2>
            <p className="text-sm sm:text-base text-[#4A412D] leading-relaxed">
              Provide your load dimensions, site location, and expected project timing. Our coordination team will advise on suitable crane configurations and confirm availability.
            </p>
          </div>
          <div className="lg:col-span-7 bg-[#F2EDE5] border border-[#D4C09C] p-7 sm:p-10">
            <RequirementForm ctaLabel="Request Equipment Advice" />
          </div>
        </div>
      </section>
    </div>
  );
}
