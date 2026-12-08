import React, { useState } from 'react';
import { Plus, Minus, ArrowRight, ArrowLeft } from 'lucide-react';
import { COMPANY, FAQS } from '../data/siteData';
import { useRouter, usePageSEO } from '../lib/router';
import { Breadcrumbs } from '../components/Layout';
import { TechnicalCraneBlueprint } from '../components/Graphics';

export function FaqPage() {
  usePageSEO(
    'Frequently Asked Questions — Crane Rental Services',
    'Answers to common questions about crane rental services, heavy machinery moving, site requirements, and requesting a project quotation.'
  );
  const { navigate } = useRouter();
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [category, setCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(FAQS.map((f) => f.category)))];
  const visibleFaqs = category === 'All' ? FAQS : FAQS.filter((f) => f.category === category);

  return (
    <div className="pt-24 bg-[#E7E0D4]">
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-8 pb-24">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]} />

        <div className="mt-10 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C]">
              TECHNICAL FAQ DIRECTORY
            </p>
            <h1 className="font-display text-4xl sm:text-5xl leading-[1.05] text-[#462D4A]">
              Questions Before Your Next Lift?
            </h1>
            <p className="text-base text-[#4A412D] leading-relaxed">
              Browse practical answers on our crane rental scope, site preparation, and how to submit a lifting enquiry.
            </p>
            <div className="bg-[#F2EDE5] border border-[#D4C09C] p-5">
              <TechnicalCraneBlueprint variant="faq" className="w-full" />
            </div>
            <button
              type="button"
              onClick={() => navigate('/quote')}
              className="inline-flex items-center gap-3 bg-[#755179] hover:bg-[#5E3F62] text-[#F2EDE5] px-6 py-3.5 text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Ask Our Project Team</span>
              <ArrowRight className="w-4 h-4 text-[#D4C09C]" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setOpenIdx(0);
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    category === cat
                      ? 'bg-[#755179] text-[#F2EDE5]'
                      : 'bg-[#F2EDE5] text-[#4A412D] border border-[#D4C09C] hover:bg-[#DDD4C4]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="border-t border-[#B69E6E]/60 divide-y divide-[#D4C09C]">
              {visibleFaqs.map((faq, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={faq.question} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-start justify-between gap-6 text-left cursor-pointer group"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono-tech text-xs text-[#B69E6E]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-base sm:text-lg font-semibold text-[#27211C] group-hover:text-[#755179] transition-colors">
                          {faq.question}
                        </span>
                      </div>
                      <span className="mt-1 text-[#755179] shrink-0">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="pl-9 pr-4 pt-3 text-sm sm:text-base text-[#4A412D] leading-relaxed">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function PrivacyPolicyPage() {
  usePageSEO(
    'Privacy Policy',
    'How Kestrel Lifting handles project enquiry details, contact information, and site documentation submitted through our website.'
  );

  return (
    <div className="pt-24 bg-[#E7E0D4]">
      <section className="max-w-[960px] mx-auto px-6 lg:px-12 pt-8 pb-24 space-y-10">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />
        <header className="space-y-3 border-b border-[#B69E6E]/55 pb-8">
          <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C]">
            LEGAL DOCUMENTATION
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-[#462D4A]">Privacy Policy</h1>
          <p className="text-sm text-[#7C6E4C]">Effective Date: 2026 · {COMPANY.name}</p>
        </header>

        <div className="space-y-8 text-base text-[#27211C]/85 leading-relaxed">
          <section className="space-y-2.5">
            <h2 className="font-display text-2xl text-[#462D4A]">1. Information We Collect</h2>
            <p>
              When you submit a crane rental enquiry or project requirement brief, we collect the contact and project details you provide—such as your name, company name, phone number, email address, project location, material description, and expected dates.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-2xl text-[#462D4A]">2. How We Use Your Details</h2>
            <p>
              Submitted project information is used strictly to review lifting requirements, prepare crane rental quotations, coordinate site discussions, and respond to your direct requests. We do not sell or rent client contact records to third parties.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-2xl text-[#462D4A]">3. Data Retention &amp; Access</h2>
            <p>
              We retain enquiry records only as long as necessary for project coordination, quotation follow-up, and applicable commercial record-keeping. To request updates or deletion of your contact information, write to{' '}
              <a href={COMPANY.emailHref} className="text-[#755179] underline underline-offset-4">
                {COMPANY.email}
              </a>
              .
            </p>
          </section>
        </div>
      </section>
    </div>
  );
}

export function TermsPage() {
  usePageSEO(
    'Terms and Conditions',
    'General website usage and crane rental quotation terms for Kestrel Lifting.'
  );

  return (
    <div className="pt-24 bg-[#E7E0D4]">
      <section className="max-w-[960px] mx-auto px-6 lg:px-12 pt-8 pb-24 space-y-10">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Terms and Conditions' }]} />
        <header className="space-y-3 border-b border-[#B69E6E]/55 pb-8">
          <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C]">
            LEGAL DOCUMENTATION
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-[#462D4A]">
            Terms and Conditions
          </h1>
          <p className="text-sm text-[#7C6E4C]">Effective Date: 2026 · {COMPANY.name}</p>
        </header>

        <div className="space-y-8 text-base text-[#27211C]/85 leading-relaxed">
          <section className="space-y-2.5">
            <h2 className="font-display text-2xl text-[#462D4A]">1. Illustrative Content Notice</h2>
            <p>
              Technical diagrams, schematic overlays, and crane elevation graphics shown on this website are illustrative communication aids only and do not constitute engineered lift plans, load charts, or site-specific operational instructions.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-2xl text-[#462D4A]">2. Quotations &amp; Service Agreements</h2>
            <p>
              Submitting an enquiry through the Project Requirement Planner initiates a commercial discussion and does not form a binding hire contract. Specific crane configurations, schedules, ground requirements, and pricing are confirmed in formal written project agreements after site and requirement review.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-2xl text-[#462D4A]">3. Site Responsibility</h2>
            <p>
              Accurate disclosure of load weights, ground conditions, underground utilities, and site access constraints is essential to safe lifting coordination and forms part of every confirmed crane rental engagement.
            </p>
          </section>
        </div>
      </section>
    </div>
  );
}

export function NotFoundPage() {
  usePageSEO('Page Not Found — 404', 'The requested page could not be located on Kestrel Lifting.');
  const { navigate } = useRouter();

  return (
    <div className="pt-28 pb-24 bg-[#E7E0D4] min-h-[75vh] flex items-center">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 w-full">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono-tech text-xs tracking-[0.18em] text-[#7C6E4C]">
              ERROR 404 · COORDINATE NOT FOUND
            </p>
            <h1 className="font-display text-5xl sm:text-6xl text-[#462D4A] leading-[1.03]">
              This Lifting Route Does Not Exist.
            </h1>
            <p className="text-base text-[#4A412D] max-w-xl leading-relaxed">
              The page you requested may have moved or the URL may be mistyped. Return to the homepage or explore our eight crane rental services directly.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="inline-flex items-center gap-2.5 bg-[#755179] hover:bg-[#5E3F62] text-[#F2EDE5] px-7 py-3.5 text-sm font-semibold transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D4C09C]" aria-hidden="true" />
                <span>Return to Homepage</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="inline-flex items-center gap-2 border border-[#7C6E4C]/55 hover:border-[#755179] text-[#27211C] px-6 py-3.5 text-sm font-medium transition-colors cursor-pointer"
              >
                <span>Browse Crane Services</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 bg-[#F2EDE5] border border-[#D4C09C] p-8">
            <TechnicalCraneBlueprint variant="positioning" className="w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
