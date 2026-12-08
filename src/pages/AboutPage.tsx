import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COMPANY, IMAGES, WHY_CHOOSE_PILLARS } from '../data/siteData';
import { useRouter, usePageSEO } from '../lib/router';
import { Breadcrumbs } from '../components/Layout';
import { BoomDivider, EditorialImage, TechnicalCraneBlueprint } from '../components/Graphics';

const APPROACH_TIMELINE = [
  {
    code: 'I',
    heading: 'Engineering-Led Preparation',
    body: 'Before any crane is mobilised, we examine load geometry, lift reach, access corridors, and site surface conditions so equipment fits the actual working environment.',
  },
  {
    code: 'II',
    heading: 'Practical Site Coordination',
    body: 'Construction sites, active factories, and civil infrastructure corridors demand tight timing. We work directly with project managers, riggers, and transport crews to keep operations orderly.',
  },
  {
    code: 'III',
    heading: 'Clear Scope & Transparent Discussions',
    body: 'We do not rely on inflated claims or generic packages. Every quotation reflects verified project parameters and open communication from enquiry through completion.',
  },
  {
    code: 'IV',
    heading: 'Dedicated Multi-Sector Support',
    body: 'From unloading heavy production machinery at a warehouse to positioning structural steel trusses on commercial towers, our service adapts cleanly across industrial sectors.',
  },
];

const PROFESSIONAL_VALUES = [
  {
    title: 'Operational Clarity',
    detail: 'Direct communication on schedules, site access prerequisites, and crane positioning before work commences.',
  },
  {
    title: 'Safety Awareness',
    detail: 'Thoughtful consideration of ground conditions, perimeter clearances, overhead obstructions, and coordinated site protocols.',
  },
  {
    title: 'Project Understanding',
    detail: 'Taking time to understand how each lift fits within the broader construction, manufacturing, or infrastructure timetable.',
  },
  {
    title: 'Dependable Follow-Through',
    detail: 'Structured scheduling and consistent responsiveness from first enquiry to final demobilisation.',
  },
];

export function AboutPage() {
  usePageSEO(
    'About Us — Industrial Crane Rental & Lifting Approach',
    'Learn about Kestrel Lifting, our engineering-focused crane rental philosophy, professional values, and lifting support across construction, industrial, and infrastructure projects.'
  );
  const { navigate } = useRouter();

  return (
    <div className="pt-24 bg-[#E7E0D4]">
      {/* Editorial Company Profile Hero */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-8 pb-16 lg:pb-24">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />

        <div className="mt-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C]">
              COMPANY PROFILE · {COMPANY.descriptor}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] leading-[1.03] text-[#462D4A]">
              Engineered Lifting Support Built Around Real Site Demands.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg text-[#4A412D] leading-relaxed">
              {COMPANY.name} is a crane rental and heavy lifting solutions provider serving construction contractors, industrial manufacturers, warehouse operators, and civil infrastructure developers.
            </p>
          </div>
        </div>

        {/* Full-Width Architectural Feature Image + Inset Narrative */}
        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8 relative aspect-[16/9] clip-boom-tr border border-[#B69E6E]/50">
            <EditorialImage
              src={IMAGES.heroCrane}
              alt="Towering all-terrain lattice crane silhouetted against a twilight deep aubergine sky"
              loading="eager"
              className="w-full h-full"
            />
          </div>
          <div className="lg:col-span-4 bg-[#462D4A] text-[#F2EDE5] p-8 sm:p-10 flex flex-col justify-between">
            <div className="space-y-4">
              <p className="font-mono-tech text-xs tracking-[0.14em] text-[#D4C09C]">
                SERVICE PHILOSOPHY
              </p>
              <h2 className="font-display text-2xl sm:text-3xl leading-snug">
                Precision starts long before the hook moves.
              </h2>
              <p className="text-sm text-[#E7E0D4]/85 leading-relaxed">
                Heavy lifting is rarely just about hiring a machine. Every successful lift depends on matching crane geometry to site realities, respecting ground and overhead boundaries, and coordinating closely with the teams on the floor.
              </p>
            </div>
            <div className="pt-6 border-t border-[#D4C09C]/25 mt-6">
              <button
                type="button"
                onClick={() => navigate('/quote')}
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#D4C09C] hover:text-[#F2EDE5] transition-colors cursor-pointer"
              >
                <span>Discuss a Project With Us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <BoomDivider tone="light" angleLabel="CRANE RENTAL APPROACH · FOUR PILLARS" />

      {/* Timeline-Style Company & Crane Rental Approach */}
      <section className="bg-[#F2EDE5] py-20 lg:py-28 border-t border-[#D4C09C]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-6">
              <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C]">
                OUR METHODOLOGY
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#462D4A] leading-tight">
                How We Approach Every Crane Rental Brief
              </h2>
              <p className="text-sm text-[#4A412D] leading-relaxed">
                Whether coordinating a single heavy machinery offload or supporting multi-week structural installation, our team follows a disciplined, site-first process.
              </p>
              <div className="pt-2">
                <TechnicalCraneBlueprint variant="positioning" className="w-full" />
              </div>
            </div>

            <div className="lg:col-span-8 border-l border-[#B69E6E]/60 pl-6 sm:pl-10 space-y-10">
              {APPROACH_TIMELINE.map((item) => (
                <div key={item.code} className="relative">
                  <span className="font-display text-4xl text-[#B69E6E] block mb-2">
                    {item.code}
                  </span>
                  <h3 className="text-xl font-semibold text-[#27211C] mb-2">
                    {item.heading}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4A412D] leading-relaxed max-w-2xl">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Support Capabilities & Values */}
      <section className="bg-[#462D4A] text-[#F2EDE5] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="font-mono-tech text-xs tracking-[0.16em] text-[#D4C09C]">
                PROFESSIONAL VALUES
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.08]">
                Built for Contractors, Engineers &amp; Facility Leaders
              </h2>
              <div className="grid sm:grid-cols-2 gap-6 pt-4">
                {PROFESSIONAL_VALUES.map((val) => (
                  <div key={val.title} className="border-t border-[#D4C09C]/35 pt-4">
                    <h3 className="text-base font-semibold text-[#D4C09C] mb-1.5">
                      {val.title}
                    </h3>
                    <p className="text-sm text-[#E7E0D4]/80 leading-relaxed">
                      {val.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] clip-boom-bl border border-[#B69E6E]/50">
                <EditorialImage
                  src={IMAGES.industrialMachinery}
                  alt="Industrial crane hoisting heavy production machinery inside a modern manufacturing facility"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Us + CTA */}
      <section className="bg-[#E7E0D4] py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="mb-12 max-w-2xl">
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C] mb-2">
              WHY WORK WITH US
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#462D4A]">
              Six Commitments That Guide Our Lifting Support
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 pb-14 border-b border-[#D4C09C]">
            {WHY_CHOOSE_PILLARS.map((p) => (
              <div key={p.number} className="space-y-2 border-t border-[#B69E6E]/60 pt-5">
                <span className="font-mono-tech text-xs text-[#7C6E4C]">{p.number}</span>
                <h3 className="text-lg font-semibold text-[#27211C]">{p.title}</h3>
                <p className="text-sm text-[#4A412D] leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>

          <div className="pt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl text-[#462D4A]">
                Planning an upcoming construction or industrial lift?
              </h3>
              <p className="text-sm text-[#4A412D] mt-1">
                Share your requirements and our team will prepare a project-focused crane rental proposal.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/quote')}
              className="inline-flex items-center gap-3 bg-[#755179] hover:bg-[#5E3F62] text-[#F2EDE5] px-7 py-4 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4 text-[#D4C09C]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
