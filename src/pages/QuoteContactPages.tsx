import React from 'react';
import { Phone, Mail, MapPin, MessageSquare, Clock, ExternalLink } from 'lucide-react';
import { COMPANY, IMAGES } from '../data/siteData';
import { useRouter, usePageSEO } from '../lib/router';
import { Breadcrumbs } from '../components/Layout';
import { EditorialImage } from '../components/Graphics';
import { RequirementForm } from '../components/RequirementForm';

export function QuotePage() {
  usePageSEO(
    'Request a Crane Rental Quote — Project Requirement Planner',
    'Submit your lifting requirements, project location, material details, and target dates to receive a tailored crane rental quotation from Kestrel Lifting.'
  );
  const { preselectedService } = useRouter();

  return (
    <div className="pt-24 bg-[#E7E0D4]">
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-8 pb-24">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Request a Quote' }]} />

        <div className="mt-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Context & Direct Desk Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C]">
                PROJECT REQUIREMENT PLANNER
              </p>
              <h1 className="font-display text-4xl sm:text-5xl leading-[1.04] text-[#462D4A]">
                Request a Project Quote
              </h1>
              <p className="text-base text-[#4A412D] leading-relaxed">
                Tell us what you need to lift, where your site is located, and when operations are planned. Every enquiry is reviewed directly by our project coordination team.
              </p>
            </div>

            <div className="relative aspect-[16/10] clip-boom-tr border border-[#B69E6E]/55">
              <EditorialImage
                src={IMAGES.heroCrane}
                alt="All-terrain heavy lifting crane prepared for project deployment"
                loading="eager"
                className="w-full h-full"
              />
            </div>

            <div className="bg-[#462D4A] text-[#F2EDE5] p-7 space-y-5">
              <p className="font-mono-tech text-xs tracking-[0.15em] text-[#D4C09C]">
                DIRECT PROJECT COORDINATION
              </p>
              <div className="space-y-3 text-sm">
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-3 text-[#F2EDE5] hover:text-[#D4C09C] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#B69E6E]" aria-hidden="true" />
                  <span className="font-mono-tech">{COMPANY.phoneDisplay}</span>
                </a>
                <a
                  href={COMPANY.emailHref}
                  className="flex items-center gap-3 text-[#E7E0D4]/90 hover:text-[#D4C09C] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#B69E6E]" aria-hidden="true" />
                  <span>{COMPANY.email}</span>
                </a>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#D4C09C] hover:text-[#F2EDE5] transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#B69E6E]" aria-hidden="true" />
                  <span>Message via WhatsApp</span>
                </a>
              </div>
              <p className="text-xs text-[#E7E0D4]/70 border-t border-[#D4C09C]/25 pt-4">
                {COMPANY.hours}
              </p>
            </div>
          </div>

          {/* Right Form Surface */}
          <div className="lg:col-span-7 bg-[#F2EDE5] border border-[#D4C09C] p-7 sm:p-10">
            <div className="pb-5 mb-6 border-b border-[#D4C09C]">
              <h2 className="font-display text-2xl sm:text-3xl text-[#462D4A]">
                Project &amp; Lifting Details
              </h2>
              <p className="text-xs sm:text-sm text-[#7C6E4C] mt-1">
                Complete the fields below and we will follow up to confirm crane suitability and scheduling.
              </p>
            </div>
            <RequirementForm
              defaultService={preselectedService}
              ctaLabel="Submit Lifting Requirement"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export function ContactPage() {
  usePageSEO(
    'Contact Us — Crane Rental & Project Coordination Desk',
    'Get in touch with Kestrel Lifting by phone, email, WhatsApp, or enquiry form to discuss your construction, industrial, or infrastructure crane rental project.'
  );

  return (
    <div className="pt-24 bg-[#E7E0D4]">
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-8 pb-24">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />

        <div className="mt-10 grid lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C]">
              CONTACT OUR TEAM
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] leading-[1.03] text-[#462D4A]">
              Speak Directly With Our Lifting Coordination Desk.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#4A412D] leading-relaxed">
              Reach out for site discussions, equipment availability questions, or upcoming crane rental schedules across commercial, industrial, and civil projects.
            </p>
          </div>
        </div>

        {/* Contact Details Row */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          <div className="bg-[#F2EDE5] border border-[#D4C09C] p-6 space-y-2.5">
            <Phone className="w-5 h-5 text-[#755179]" aria-hidden="true" />
            <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[#7C6E4C]">PHONE</p>
            <a
              href={COMPANY.phoneHref}
              className="block font-mono-tech text-base font-medium text-[#27211C] hover:text-[#755179] transition-colors"
            >
              {COMPANY.phoneDisplay}
            </a>
            <p className="text-xs text-[#7C6E4C]">Direct project enquiries</p>
          </div>

          <div className="bg-[#F2EDE5] border border-[#D4C09C] p-6 space-y-2.5">
            <Mail className="w-5 h-5 text-[#755179]" aria-hidden="true" />
            <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[#7C6E4C]">EMAIL</p>
            <a
              href={COMPANY.emailHref}
              className="block text-sm sm:text-base font-medium text-[#27211C] hover:text-[#755179] transition-colors break-all"
            >
              {COMPANY.email}
            </a>
            <p className="text-xs text-[#7C6E4C]">Drawings &amp; site briefs welcome</p>
          </div>

          <div className="bg-[#F2EDE5] border border-[#D4C09C] p-6 space-y-2.5">
            <MessageSquare className="w-5 h-5 text-[#755179]" aria-hidden="true" />
            <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[#7C6E4C]">WHATSAPP</p>
            <a
              href={COMPANY.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#755179] hover:text-[#462D4A]"
            >
              <span>Start WhatsApp Chat</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <p className="text-xs text-[#7C6E4C]">Quick site photos &amp; location pins</p>
          </div>

          <div className="bg-[#F2EDE5] border border-[#D4C09C] p-6 space-y-2.5">
            <MapPin className="w-5 h-5 text-[#755179]" aria-hidden="true" />
            <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[#7C6E4C]">OPERATIONS DESK</p>
            <p className="text-sm font-medium text-[#27211C]">{COMPANY.addressLine1}</p>
            <p className="text-xs text-[#7C6E4C]">{COMPANY.addressLine2}</p>
          </div>
        </div>

        {/* Split: Architectural Location Map Panel + Enquiry Form */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            {/* Architectural Site Corridor Schematic Map with Google Maps Link */}
            <div className="bg-[#462D4A] text-[#F2EDE5] border border-[#B69E6E]/55 overflow-hidden">
              <div className="relative aspect-[4/3] bg-[#2C1B30] bg-blueprint-dark p-6 flex flex-col justify-between">
                <svg
                  viewBox="0 0 400 260"
                  className="absolute inset-0 w-full h-full opacity-55 pointer-events-none"
                  aria-hidden="true"
                >
                  <path d="M0 190 Q120 175 210 120 T400 65" stroke="#B69E6E" strokeWidth="2" fill="none" />
                  <path d="M40 0 L165 260" stroke="#D4C09C" strokeOpacity="0.4" strokeWidth="1.2" />
                  <path d="M260 0 L225 260" stroke="#D4C09C" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 4" />
                  <circle cx="212" cy="118" r="26" stroke="#B69E6E" strokeOpacity="0.45" fill="none" />
                  <circle cx="212" cy="118" r="7" fill="#B69E6E" />
                </svg>

                <div className="relative z-10 flex items-center justify-between font-mono-tech text-[11px] text-[#D4C09C]">
                  <span>OPERATIONS CORRIDOR MAP</span>
                  <span>REGIONAL DISPATCH</span>
                </div>

                <div className="relative z-10 bg-[#2C1B30]/90 border border-[#B69E6E]/50 p-4 max-w-xs">
                  <p className="font-display text-lg text-[#F2EDE5]">{COMPANY.name}</p>
                  <p className="text-xs text-[#E7E0D4]/80 mt-1">
                    {COMPANY.addressLine1}, {COMPANY.addressLine2}
                  </p>
                  <a
                    href={COMPANY.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4C09C] hover:text-[#F2EDE5]"
                  >
                    <span>Open Location in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="p-6 flex items-center gap-3 text-xs text-[#E7E0D4]/85 border-t border-[#D4C09C]/20">
                <Clock className="w-4 h-4 text-[#B69E6E] shrink-0" aria-hidden="true" />
                <span>{COMPANY.hours}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F2EDE5] border border-[#D4C09C] p-7 sm:p-10">
            <div className="pb-5 mb-6 border-b border-[#D4C09C]">
              <h2 className="font-display text-2xl sm:text-3xl text-[#462D4A]">
                Send an Enquiry
              </h2>
              <p className="text-xs sm:text-sm text-[#7C6E4C] mt-1">
                Share your project brief below and our team will respond directly.
              </p>
            </div>
            <RequirementForm ctaLabel="Send Enquiry" />
          </div>
        </div>
      </section>
    </div>
  );
}
