import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/siteData';
import { useRouter, usePageSEO } from '../lib/router';
import { Breadcrumbs } from '../components/Layout';
import {
  BoomDivider,
  EditorialImage,
  ServiceLineIcon,
  ServiceSchematicOverlay,
} from '../components/Graphics';
import { RequirementForm } from '../components/RequirementForm';

export function ServiceDetailPage({ service }: { service: ServiceItem }) {
  usePageSEO(
    `${service.title} — Crane Rental Services`,
    `${service.summary} Discuss crane selection, site coordination, and project scheduling with Kestrel Lifting.`
  );
  const { navigate } = useRouter();
  const related = SERVICES.filter((s) => service.relatedSlugs.includes(s.slug));
  const isEven = Number(service.number) % 2 === 0;

  return (
    <div className="bg-[#E7E0D4]">
      {/* Service-Specific Architectural Hero (Alternating Layout Composition per Service) */}
      <section className="relative bg-[#462D4A] text-[#F2EDE5] pt-28 pb-16 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-blueprint-dark pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
          <Breadcrumbs
            dark
            items={[
              { label: 'Home', to: '/' },
              { label: 'Crane Services', to: '/services' },
              { label: service.shortTitle },
            ]}
          />

          <div className="mt-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className={`lg:col-span-6 space-y-6 ${isEven ? 'lg:order-2' : ''}`}>
              <div className="flex items-center gap-3 text-[#D4C09C]">
                <ServiceLineIcon type={service.icon} className="w-5 h-5" />
                <span className="font-mono-tech text-xs tracking-[0.16em]">
                  SERVICE {service.number} · {service.diagramLabel}
                </span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.04]">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-[#E7E0D4]/90 leading-relaxed">
                {service.summary}
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => navigate('#service-enquiry')}
                  className="inline-flex items-center gap-3 bg-[#B69E6E] hover:bg-[#D4C09C] text-[#27211C] px-7 py-3.5 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Request a Quote for This Service</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/process')}
                  className="inline-flex items-center gap-2 border border-[#D4C09C]/55 hover:border-[#D4C09C] text-[#F2EDE5] px-6 py-3.5 text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>How We Coordinate Lifts</span>
                </button>
              </div>
            </div>

            <div className={`lg:col-span-6 relative ${isEven ? 'lg:order-1' : ''}`}>
              <div
                className={`relative aspect-[16/10] border border-[#B69E6E]/55 ${
                  isEven ? 'clip-boom-bl' : 'clip-boom-tr'
                }`}
              >
                <EditorialImage
                  src={service.image}
                  alt={service.imageAlt}
                  loading="eager"
                  className="w-full h-full"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-6 left-6 bg-[#2C1B30]/95 border border-[#B69E6E]/60 p-3.5">
                <ServiceSchematicOverlay serviceNumber={service.number} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction & Project Applications */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C]">
              SERVICE OVERVIEW
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#462D4A] leading-tight">
              Planned Lifting Around Real Site Conditions
            </h2>
            <p className="text-base text-[#4A412D] leading-relaxed">
              {service.introduction}
            </p>
          </div>

          <div className="lg:col-span-7 bg-[#F2EDE5] border border-[#D4C09C] p-8 sm:p-10">
            <p className="font-mono-tech text-xs tracking-[0.15em] text-[#7C6E4C] mb-5">
              PRIMARY PROJECT APPLICATIONS
            </p>
            <ul className="space-y-4">
              {service.applications.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-4 border-t border-[#D4C09C]/70 pt-4 first:border-t-0 first:pt-0"
                >
                  <span className="font-mono-tech text-xs text-[#B69E6E] mt-1">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm sm:text-base text-[#27211C] leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <BoomDivider tone="light" angleLabel={`SERVICE ${service.number} · EXECUTION WORKFLOW`} />

      {/* 4-Stage Service Workflow + Site Considerations */}
      <section className="bg-[#F2EDE5] py-20 lg:py-24 border-t border-[#D4C09C]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-16">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C] mb-3">
              SERVICE WORKFLOW
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#462D4A]">
              How We Coordinate {service.shortTitle}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.workflow.map((wf) => (
              <div key={wf.step} className="border-t border-[#B69E6E] pt-5 space-y-2.5">
                <span className="font-display text-4xl text-[#B69E6E] leading-none block">
                  {wf.step}
                </span>
                <h3 className="text-lg font-semibold text-[#462D4A]">{wf.title}</h3>
                <p className="text-sm text-[#4A412D] leading-relaxed">{wf.detail}</p>
              </div>
            ))}
          </div>

          {/* Important Project Considerations */}
          <div className="grid lg:grid-cols-12 gap-8 pt-10 border-t border-[#D4C09C]">
            <div className="lg:col-span-5">
              <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C] mb-2">
                SITE &amp; TECHNICAL CONSIDERATIONS
              </p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#462D4A]">
                Key Factors Reviewed Ahead of Lift Day
              </h3>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {service.considerations.map((c) => (
                <div key={c} className="bg-[#E7E0D4] border border-[#D4C09C] p-5 text-sm text-[#27211C] leading-relaxed">
                  {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service-Specific FAQ + Embedded Enquiry Form */}
      <section id="service-enquiry" className="bg-[#E7E0D4] py-20 lg:py-28 border-t border-[#D4C09C]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C] mb-2">
                COMMON QUESTIONS
              </p>
              <h2 className="font-display text-3xl text-[#462D4A]">
                Questions About {service.shortTitle}
              </h2>
            </div>

            <div className="space-y-6 divide-y divide-[#D4C09C]">
              {service.faqs.map((faq) => (
                <div key={faq.question} className="pt-5 first:pt-0">
                  <h3 className="text-base font-semibold text-[#27211C] mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-[#4A412D] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>

            {/* Related Services */}
            <div className="pt-6 border-t border-[#B69E6E]/55">
              <p className="font-mono-tech text-xs tracking-[0.15em] text-[#7C6E4C] mb-4">
                RELATED LIFTING SERVICES
              </p>
              <div className="space-y-2.5">
                {related.map((rel) => (
                  <button
                    key={rel.slug}
                    type="button"
                    onClick={() => navigate(`/services/${rel.slug}`)}
                    className="w-full flex items-center justify-between bg-[#F2EDE5] hover:bg-[#DDD4C4] border border-[#D4C09C] px-4 py-3 text-left transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-medium text-[#27211C]">
                      <span className="font-mono-tech text-xs text-[#B69E6E] mr-2.5">
                        {rel.number}
                      </span>
                      {rel.title}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#755179] shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F2EDE5] border border-[#D4C09C] p-7 sm:p-10">
            <div className="pb-5 mb-6 border-b border-[#D4C09C]">
              <p className="font-mono-tech text-xs tracking-[0.15em] text-[#7C6E4C]">
                SERVICE ENQUIRY
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-[#462D4A] mt-1">
                Discuss {service.title}
              </h2>
            </div>
            <RequirementForm
              defaultService={service.title}
              ctaLabel="Submit Service Enquiry"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
