import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { WORKFLOW_STAGES } from '../data/siteData';
import { useRouter, usePageSEO } from '../lib/router';
import { Breadcrumbs } from '../components/Layout';
import { BoomDivider, TechnicalCraneBlueprint } from '../components/Graphics';

export function ProcessPage() {
  usePageSEO(
    'Work Process — From Initial Enquiry to Lifting Support',
    'Understand how Kestrel Lifting plans crane rental operations across five structured stages: requirement review, site assessment, equipment selection, coordination, and execution.'
  );
  const { navigate } = useRouter();
  const [selectedStage, setSelectedStage] = useState(0);

  return (
    <div className="pt-24 bg-[#E7E0D4]">
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-8 pb-16">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Work Process' }]} />

        <div className="mt-10 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C]">
              ENGINEERING WORKFLOW · FIVE STAGES
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] leading-[1.03] text-[#462D4A]">
              Structured Coordination From First Enquiry to Final Placement.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#4A412D] leading-relaxed">
              Every safe, punctual lift starts with clear information. Explore our five-stage workflow to see what happens between your first call and crane demobilisation.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Stage Explorer */}
      <section className="bg-[#462D4A] text-[#F2EDE5] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-12">
            {WORKFLOW_STAGES.map((stage, idx) => {
              const active = idx === selectedStage;
              return (
                <button
                  key={stage.number}
                  type="button"
                  onClick={() => setSelectedStage(idx)}
                  className={`text-left p-4 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#755179] border-[#D4C09C] text-[#F2EDE5]'
                      : 'bg-[#2C1B30]/60 border-[#D4C09C]/25 text-[#E7E0D4]/75 hover:border-[#B69E6E]'
                  }`}
                >
                  <span className="font-mono-tech text-xs text-[#D4C09C] block mb-1">
                    STAGE {stage.number}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold leading-snug block">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-center bg-[#2C1B30]/75 border border-[#B69E6E]/45 p-8 sm:p-12">
            <div className="lg:col-span-7 space-y-5">
              <span className="font-display text-6xl text-[#B69E6E] leading-none block">
                {WORKFLOW_STAGES[selectedStage].number}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-[#F2EDE5]">
                {WORKFLOW_STAGES[selectedStage].title}
              </h2>
              <p className="text-base sm:text-lg text-[#E7E0D4]/85 leading-relaxed">
                {WORKFLOW_STAGES[selectedStage].description}
              </p>
              <ul className="space-y-2.5 pt-2 text-sm text-[#D4C09C]">
                {WORKFLOW_STAGES[selectedStage].deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-3">
                    <span aria-hidden="true">—</span>
                    <span className="text-[#E7E0D4]/90">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5 bg-[#E7E0D4] p-6 border border-[#B69E6E]/60">
              <TechnicalCraneBlueprint variant="faq" className="w-full" />
            </div>
          </div>
        </div>
      </section>

      <BoomDivider tone="light" angleLabel="PRE-ENQUIRY PREPARATION GUIDE" />

      {/* Preparation Checklist */}
      <section className="bg-[#F2EDE5] py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C]">
              HELPFUL BRIEFING DETAILS
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#462D4A]">
              What Helps Us Quote Faster
            </h2>
            <p className="text-sm sm:text-base text-[#4A412D] leading-relaxed">
              You do not need complete engineering drawings to start a conversation, though having these five points handy streamlines equipment review.
            </p>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {[
              { n: '01', t: 'Material or Machine Type', d: 'Brief description, approximate weight, and overall dimensions.' },
              { n: '02', t: 'Lift Height & Reach', d: 'Estimated vertical elevation and horizontal distance from crane standing area.' },
              { n: '03', t: 'Site Access & Ground', d: 'Gate widths, paved or compacted surface, and any overhead obstructions.' },
              { n: '04', t: 'Target Schedule', d: 'Expected project date, delivery trailer timing, and any restricted hours.' },
            ].map((item) => (
              <div key={item.n} className="bg-[#E7E0D4] border border-[#D4C09C] p-6 space-y-2">
                <span className="font-mono-tech text-xs text-[#B69E6E]">{item.n}</span>
                <h3 className="font-semibold text-[#462D4A]">{item.t}</h3>
                <p className="text-sm text-[#4A412D] leading-relaxed">{item.d}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 mt-14 pt-10 border-t border-[#D4C09C] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="font-display text-2xl text-[#462D4A]">
            Ready to start Stage 01 for your project?
          </p>
          <button
            type="button"
            onClick={() => navigate('/quote')}
            className="inline-flex items-center gap-3 bg-[#755179] hover:bg-[#5E3F62] text-[#F2EDE5] px-7 py-4 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Start Your Project Discussion</span>
            <ArrowRight className="w-4 h-4 text-[#D4C09C]" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
