import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Phone,
  MessageSquare,
} from 'lucide-react';
import {
  COMPANY,
  IMAGES,
  SERVICES,
  INDUSTRIES,
  WORKFLOW_STAGES,
  PROJECTS,
  WHY_CHOOSE_PILLARS,
  FAQS,
} from '../data/siteData';
import { useRouter, usePageSEO } from '../lib/router';
import {
  BoomDivider,
  EditorialImage,
  ServiceLineIcon,
  ServiceSchematicOverlay,
  TechnicalCraneBlueprint,
} from '../components/Graphics';
import { EquipmentHotspotStage } from '../components/EquipmentHotspotStage';
import { RequirementForm } from '../components/RequirementForm';

export function HomePage() {
  usePageSEO(
    'Kestrel Lifting — Crane Rental & Heavy Lifting Solutions',
    'Professional crane rental and heavy lifting solutions for construction, industrial machinery handling, structural installation, and infrastructure projects.'
  );

  const { navigate } = useRouter();
  const [selectedServiceIdx, setSelectedServiceIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const industryScrollRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<HTMLElement>(null);

  const { scrollYProgress: journeyProgress } = useScroll({
    target: journeyRef,
    offset: ['start end', 'end start'],
  });
  const hookTranslateY = useTransform(journeyProgress, [0, 1], ['-10%', '82%']);

  const activeService = SERVICES[selectedServiceIdx];

  const scrollIndustries = (direction: 'left' | 'right') => {
    if (!industryScrollRef.current) return;
    const offset = direction === 'right' ? 460 : -460;
    industryScrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  // Distinct architectural image frame treatments for each of the 8 services
  const getServiceFrameClass = (idx: number) => {
    switch (idx) {
      case 0:
        return 'clip-boom-tr aspect-[4/3] lg:aspect-[16/10]';
      case 1:
        return 'aspect-[16/11] border border-[#B69E6E]/60 p-2 bg-[#462D4A]';
      case 2:
        return 'clip-boom-bl aspect-[16/10]';
      case 3:
        return 'aspect-[4/3] lg:aspect-[16/10] clip-boom-chamfer';
      case 4:
        return 'aspect-[4/3] lg:aspect-[16/10] border-t-2 border-b-2 border-[#B69E6E]';
      case 5:
        return 'aspect-[16/9] clip-boom-tr';
      case 6:
        return 'aspect-[16/10] p-2.5 bg-[#D4C09C]/30 border border-[#B69E6E]/50';
      default:
        return 'aspect-[16/10] clip-boom-bl';
    }
  };

  return (
    <div className="overflow-x-clip">
      {/* =================================================================== */}
      {/* SECTION 01: DRAMATIC EDITORIAL HERO — ASYMMETRICAL ARCHITECTURE      */}
      {/* =================================================================== */}
      <section className="relative min-h-[92vh] bg-[#462D4A] text-[#F2EDE5] flex flex-col justify-between overflow-hidden pt-24">
        {/* Background subtle blueprint grid & diagonal measurement markings */}
        <div className="absolute inset-0 bg-blueprint-dark pointer-events-none" aria-hidden="true" />

        {/* Architectural Crane Photography occupying ~65% asymmetric right/upper field */}
        <div className="absolute top-0 right-0 w-full lg:w-[68%] h-[78%] lg:h-[88%] pointer-events-none">
          <div className="relative w-full h-full clip-boom-bl">
            <EditorialImage
              src={IMAGES.heroCrane}
              alt="Towering heavy all-terrain crane with diagonal steel lattice boom illuminated in champagne gold against a deep aubergine twilight sky"
              loading="eager"
              className="w-full h-full"
              imgClassName="object-cover object-center"
            />
            {/* Measured gradient scrim for WCAG AA contrast on lower-left typography */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#462D4A] via-[#462D4A]/65 to-[#2C1B30]/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#462D4A] via-transparent to-[#2C1B30]/45" />
          </div>
        </div>

        {/* Technical Lifting-Angle & Measurement SVG Overlay */}
        <svg
          viewBox="0 0 1440 760"
          fill="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
          aria-hidden="true"
        >
          <line x1="88" y1="120" x2="88" y2="680" stroke="#D4C09C" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="88" y1="620" x2="1360" y2="110" stroke="#B69E6E" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="6 6" />
          <path d="M235 620 A 150 150 0 0 0 218 552" stroke="#D4C09C" strokeWidth="1.2" />
          <circle cx="88" cy="620" r="3" fill="#B69E6E" />
          <text x="248" y="592" fill="#D4C09C" fontSize="11" fontFamily="IBM Plex Mono, monospace" letterSpacing="2">
            LIFT VECTOR · 38°
          </text>
        </svg>

        {/* Main Asymmetric Hero Grid */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 lg:px-12 flex-1 flex flex-col justify-between py-10 lg:py-14">
          {/* Upper Row: Brand Descriptor + Floating Service Categories Panel */}
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
            <div className="space-y-3">
              <p className="font-mono-tech text-[11px] sm:text-xs tracking-[0.2em] text-[#D4C09C]">
                {COMPANY.descriptor}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#E7E0D4]/80">
                <span>Precision Lifting</span>
                <span className="text-[#B69E6E]" aria-hidden="true">·</span>
                <span>Industrial Handling</span>
                <span className="text-[#B69E6E]" aria-hidden="true">·</span>
                <span>Structural Installation</span>
                <span className="text-[#B69E6E]" aria-hidden="true">·</span>
                <span>Project Support</span>
              </div>
            </div>

            {/* Floating Technical Service Categories Panel */}
            <aside className="hidden md:block w-80 bg-[#2C1B30]/82 backdrop-blur-md border border-[#B69E6E]/45 p-5">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#D4C09C]/25">
                <span className="font-mono-tech text-[11px] tracking-[0.15em] text-[#D4C09C]">
                  LIFTING DISCIPLINES
                </span>
                <span className="font-mono-tech text-[11px] text-[#B69E6E]">01 — 08</span>
              </div>
              <ul className="space-y-2">
                {SERVICES.slice(0, 4).map((svc) => (
                  <li key={svc.slug}>
                    <button
                      type="button"
                      onClick={() => navigate(`/services/${svc.slug}`)}
                      className="w-full flex items-center justify-between text-left text-xs text-[#F2EDE5]/85 hover:text-[#D4C09C] transition-colors cursor-pointer py-0.5"
                    >
                      <span className="truncate pr-2">
                        <span className="font-mono-tech text-[#B69E6E] mr-2">{svc.number}</span>
                        {svc.shortTitle}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#B69E6E]" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="mt-3 pt-3 border-t border-[#D4C09C]/20 w-full flex items-center justify-between text-[11px] font-semibold tracking-wider text-[#D4C09C] hover:text-[#F2EDE5] cursor-pointer"
              >
                <span>ALL EIGHT SERVICES</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </aside>
          </div>

          {/* Lower-Left Dominant Editorial Headline & CTAs */}
          <div className="mt-16 lg:mt-20 max-w-3xl">
            <h1 className="font-display text-[clamp(2.85rem,6.2vw,5.4rem)] leading-[0.98] tracking-[-0.015em] text-[#F2EDE5]">
              Engineered to Lift.
              <span className="block text-[#D4C09C] italic mt-1">Built to Move.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#E7E0D4]/90 max-w-2xl leading-relaxed">
              Professional Crane Rental &amp; Heavy Lifting Solutions for Construction, Industrial and Infrastructure Projects.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/quote')}
                className="inline-flex items-center gap-3 bg-[#B69E6E] hover:bg-[#D4C09C] text-[#27211C] px-7 py-4 text-sm font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Request a Project Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('#crane-services')}
                className="inline-flex items-center gap-3 border border-[#D4C09C]/60 hover:border-[#D4C09C] hover:bg-[#F2EDE5]/10 text-[#F2EDE5] px-7 py-4 text-sm font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore Our Services</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Horizontal Technical Navigation Strip */}
        <div className="relative z-10 border-t border-[#B69E6E]/35 bg-[#2C1B30]/90">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="font-mono-tech text-[11px] sm:text-xs tracking-[0.16em] text-[#D4C09C]">
              FROM HEAVY MATERIAL HANDLING TO COMPLEX INDUSTRIAL MOVEMENT.
            </p>
            <div className="flex items-center gap-6 text-xs text-[#E7E0D4]/80">
              <button
                type="button"
                onClick={() => navigate('#engineering-approach')}
                className="hover:text-[#D4C09C] transition-colors cursor-pointer whitespace-nowrap"
              >
                02 · Approach
              </button>
              <button
                type="button"
                onClick={() => navigate('#crane-services')}
                className="hover:text-[#D4C09C] transition-colors cursor-pointer whitespace-nowrap"
              >
                03 · Services
              </button>
              <button
                type="button"
                onClick={() => navigate('#requirement-planner')}
                className="hover:text-[#D4C09C] transition-colors cursor-pointer whitespace-nowrap"
              >
                09 · Planner
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 02: THE ENGINEERING BEHIND EVERY LIFT                        */}
      {/* =================================================================== */}
      <section
        id="engineering-approach"
        className="relative bg-[#E7E0D4] py-20 lg:py-32"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* Left Vertical Editorial Crane Photograph */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[3/4] clip-boom-tr border border-[#B69E6E]/50">
                <EditorialImage
                  src={IMAGES.verticalCrane}
                  alt="Heavy crane operating beside an architectural travertine and steel building under construction"
                  className="w-full h-full"
                />
              </div>
              <div className="mt-3 flex items-center justify-between font-mono-tech text-[11px] text-[#7C6E4C]">
                <span>FIG 02.A · SITE ELEVATION</span>
                <span>COORDINATED HOISTING</span>
              </div>
            </div>

            {/* Right Asymmetric Editorial Column with Boundary-Overlapping Headline */}
            <div className="lg:col-span-7 lg:pt-8 space-y-10">
              <div className="lg:-ml-24 relative z-10 bg-[#E7E0D4] lg:pl-8 lg:py-4">
                <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C] mb-3">
                  02 · THE ENGINEERING BEHIND EVERY LIFT
                </p>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.04] text-[#462D4A]">
                  More Than Equipment.{' '}
                  <span className="italic text-[#755179]">The Right Lifting Support.</span>
                </h2>
              </div>

              <div className="lg:pl-10 space-y-8">
                <p className="text-base sm:text-lg text-[#27211C]/85 leading-relaxed max-w-2xl">
                  Every lifting requirement involves careful coordination, equipment selection and project understanding. We provide crane rental solutions designed to support construction, industrial handling and infrastructure operations.
                </p>

                {/* Technical Load-Positioning Illustration */}
                <div className="bg-[#F2EDE5] border border-[#D4C09C] p-5">
                  <TechnicalCraneBlueprint variant="positioning" className="w-full max-w-lg" />
                </div>

                {/* Three Staggered Editorial Principles (Deliberately Non-Uniform, Zero Identical Cards) */}
                <div className="space-y-6 pt-2">
                  <div className="grid sm:grid-cols-12 gap-4 items-baseline border-t border-[#B69E6E]/55 pt-5">
                    <span className="sm:col-span-2 font-display text-3xl text-[#B69E6E]">01</span>
                    <div className="sm:col-span-10">
                      <h3 className="text-lg font-semibold text-[#27211C]">
                        Project-focused equipment selection
                      </h3>
                      <p className="mt-1 text-sm text-[#4A412D] leading-relaxed max-w-xl">
                        We evaluate load profile, operating radius, and site clearance before recommending an appropriate crane configuration.
                      </p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-12 gap-4 items-baseline border-t border-[#B69E6E]/55 pt-5 sm:pl-10">
                    <span className="sm:col-span-2 font-display text-3xl text-[#B69E6E]">02</span>
                    <div className="sm:col-span-10">
                      <h3 className="text-lg font-semibold text-[#27211C]">
                        Professional lifting support
                      </h3>
                      <p className="mt-1 text-sm text-[#4A412D] leading-relaxed max-w-xl">
                        Structured pre-lift discussions and clear on-site alignment with your contractors, plant engineers, and delivery teams.
                      </p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-12 gap-4 items-baseline border-t border-[#B69E6E]/55 pt-5 sm:pl-20">
                    <span className="sm:col-span-2 font-display text-3xl text-[#B69E6E]">03</span>
                    <div className="sm:col-span-10">
                      <h3 className="text-lg font-semibold text-[#27211C]">
                        Flexible solutions for different site requirements
                      </h3>
                      <p className="mt-1 text-sm text-[#4A412D] leading-relaxed max-w-xl">
                        From compact urban construction sites and live factory floors to wide civil infrastructure corridors.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('/about')}
                    className="inline-flex items-center gap-3 bg-[#755179] hover:bg-[#5E3F62] text-[#F2EDE5] px-7 py-3.5 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Explore Our Engineering Approach</span>
                    <ArrowRight className="w-4 h-4 text-[#D4C09C]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BoomDivider tone="light" angleLabel="SECTION 03 · INDUSTRIAL MOVEMENT GALLERY" />

      {/* =================================================================== */}
      {/* SECTION 03: CRANE SERVICES — EXPLORE WHAT WE MOVE                    */}
      {/* =================================================================== */}
      <section
        id="crane-services"
        className="relative bg-[#462D4A] text-[#F2EDE5] py-20 lg:py-28"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
            <div>
              <p className="font-mono-tech text-xs tracking-[0.16em] text-[#D4C09C] mb-3">
                03 · CRANE SERVICES
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.06]">
                Explore What We Move
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#E7E0D4]/80 max-w-md leading-relaxed">
              Eight specialised crane rental disciplines tailored to construction materials, heavy industrial plant, structural assemblies, and civil infrastructure.
            </p>
          </div>

          {/* Horizontal Interactive Movement Gallery */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Vertical Numbered Service Navigation */}
            <div
              role="tablist"
              aria-label="Crane rental services"
              className="lg:col-span-5 divide-y divide-[#D4C09C]/20 border-t border-b border-[#D4C09C]/25"
            >
              {SERVICES.map((svc, idx) => {
                const isSelected = idx === selectedServiceIdx;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedServiceIdx(idx)}
                    className={`w-full text-left py-4 px-3 flex items-center justify-between gap-4 transition-all duration-200 cursor-pointer group ${
                      isSelected
                        ? 'bg-[#755179]/55 text-[#F2EDE5]'
                        : 'text-[#E7E0D4]/75 hover:bg-[#F2EDE5]/5 hover:text-[#F2EDE5]'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className={`font-mono-tech text-xs shrink-0 ${
                          isSelected ? 'text-[#D4C09C]' : 'text-[#B69E6E]/70'
                        }`}
                      >
                        {svc.number}
                      </span>
                      <span
                        className={`shrink-0 transition-colors ${
                          isSelected ? 'text-[#D4C09C]' : 'text-[#B69E6E]/70 group-hover:text-[#D4C09C]'
                        }`}
                      >
                        <ServiceLineIcon type={svc.icon} className="w-4 h-4" />
                      </span>
                      <span
                        className={`text-sm sm:text-[15px] leading-snug truncate ${
                          isSelected ? 'font-semibold' : 'font-medium'
                        }`}
                      >
                        {svc.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? 'text-[#D4C09C] translate-x-0.5'
                          : 'text-[#B69E6E]/40 group-hover:translate-x-0.5'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Service Showcase Stage (Unique Treatment per Service) */}
            <div className="lg:col-span-7" role="tabpanel">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div className="relative">
                  <div className={getServiceFrameClass(selectedServiceIdx)}>
                    <EditorialImage
                      src={activeService.image}
                      alt={activeService.imageAlt}
                      className="w-full h-full"
                      imgClassName="transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>

                  {/* Distinct Animated Technical Blueprint Overlay Inset */}
                  <div className="hidden sm:block absolute -bottom-5 right-5 bg-[#2C1B30]/95 border border-[#B69E6E]/60 p-3.5 shadow-xl">
                    <ServiceSchematicOverlay serviceNumber={activeService.number} />
                    <p className="font-mono-tech text-[10px] tracking-[0.12em] text-[#D4C09C] mt-2">
                      {activeService.diagramLabel}
                    </p>
                  </div>
                </div>

                <div className="pt-4 sm:pt-6 grid sm:grid-cols-12 gap-6 items-end">
                  <div className="sm:col-span-8 space-y-3">
                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-5xl text-[#B69E6E]/85 leading-none">
                        {activeService.number}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl text-[#F2EDE5] leading-tight">
                        {activeService.title}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-[#E7E0D4]/85 leading-relaxed">
                      {activeService.summary}
                    </p>
                    <p className="text-xs sm:text-sm text-[#D4C09C]/80 leading-relaxed">
                      {activeService.introduction}
                    </p>
                  </div>

                  <div className="sm:col-span-4 flex flex-col gap-3">
                    <button
                      type="button"
                      onClick={() => navigate(`/services/${activeService.slug}`)}
                      className="w-full inline-flex items-center justify-between border border-[#D4C09C]/60 hover:border-[#D4C09C] hover:bg-[#F2EDE5]/10 text-[#F2EDE5] px-4 py-3 text-xs font-semibold tracking-wide transition-colors cursor-pointer"
                    >
                      <span>Service Details</span>
                      <ArrowUpRight className="w-4 h-4 text-[#D4C09C]" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigate('/quote', { preselectedService: activeService.title })
                      }
                      className="w-full inline-flex items-center justify-between bg-[#B69E6E] hover:bg-[#D4C09C] text-[#27211C] px-4 py-3 text-xs font-semibold tracking-wide transition-colors cursor-pointer"
                    >
                      <span>Discuss Requirement</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-[#D4C09C]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#E7E0D4]/80">
              Need a tailored crane arrangement across multiple site stages?
            </p>
            <button
              type="button"
              onClick={() => navigate('/quote')}
              className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#D4C09C] hover:text-[#F2EDE5] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Discuss Your Lifting Requirement</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 04: THE EQUIPMENT PERSPECTIVE — VISUALISE THE LIFT           */}
      {/* =================================================================== */}
      <EquipmentHotspotStage showHeader={true} />

      {/* =================================================================== */}
      {/* SECTION 05: INDUSTRIES WE SUPPORT — HORIZONTAL ARCHITECTURAL GALLERY */}
      {/* =================================================================== */}
      <section className="relative bg-[#DDD4C4] py-20 lg:py-28 border-t border-[#B69E6E]/35">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C] mb-3">
                05 · INDUSTRIES WE SUPPORT
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.3rem] leading-[1.06] text-[#462D4A]">
                One Lifting Partner.{' '}
                <span className="italic text-[#755179]">Multiple Project Environments.</span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollIndustries('left')}
                aria-label="Scroll industries left"
                className="hidden md:inline-flex items-center justify-center w-11 h-11 border border-[#7C6E4C]/50 hover:border-[#755179] hover:bg-[#755179] hover:text-[#F2EDE5] text-[#27211C] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollIndustries('right')}
                aria-label="Scroll industries right"
                className="hidden md:inline-flex items-center justify-center w-11 h-11 border border-[#7C6E4C]/50 hover:border-[#755179] hover:bg-[#755179] hover:text-[#F2EDE5] text-[#27211C] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/industries')}
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#462D4A] hover:text-[#755179] ml-2 cursor-pointer whitespace-nowrap"
              >
                <span>ALL SECTORS</span>
                <ArrowUpRight className="w-4 h-4 text-[#B69E6E]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Horizontal Staggered Editorial Strip on Desktop · Stacked on Mobile */}
          <div
            ref={industryScrollRef}
            className="industry-scroll flex flex-col md:flex-row gap-8 md:overflow-x-auto pb-6 md:items-end"
          >
            {INDUSTRIES.map((ind) => {
              const sizeClasses =
                ind.proportion === 'wide'
                  ? 'md:w-[540px] aspect-[16/10]'
                  : ind.proportion === 'landscape'
                    ? 'md:w-[440px] aspect-[4/3]'
                    : ind.proportion === 'tall'
                      ? 'md:w-[340px] aspect-[3/4]'
                      : 'md:w-[360px] aspect-[4/5]';

              return (
                <article
                  key={ind.id}
                  className="shrink-0 w-full md:w-auto group flex flex-col"
                >
                  <div className={`relative overflow-hidden ${sizeClasses} border border-[#B69E6E]/45`}>
                    <EditorialImage
                      src={ind.image}
                      alt={ind.imageAlt}
                      className="w-full h-full"
                      imgClassName="transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2C1B30]/85 via-[#2C1B30]/20 to-transparent" />
                    <span className="absolute top-4 left-4 font-mono-tech text-xs tracking-[0.14em] text-[#D4C09C] bg-[#2C1B30]/75 px-2.5 py-1">
                      {ind.number}
                    </span>
                    <div className="absolute bottom-5 left-5 right-5 text-[#F2EDE5]">
                      <h3 className="font-display text-2xl sm:text-[1.65rem] leading-snug">
                        {ind.title}
                      </h3>
                    </div>
                  </div>
                  <div className="pt-4 md:max-w-[380px] flex flex-col gap-2">
                    <p className="text-sm text-[#4A412D] leading-relaxed">
                      {ind.shortDesc}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate('/industries')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#755179] hover:text-[#462D4A] transition-colors w-fit cursor-pointer"
                    >
                      <span>Explore Sector Support</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 06: PROJECT JOURNEY — DIAGONAL CABLE & BOOM TIMELINE         */}
      {/* =================================================================== */}
      <section
        ref={journeyRef}
        className="relative bg-[#E7E0D4] py-20 lg:py-32 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-16">
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C] mb-3">
                06 · PROJECT JOURNEY
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.06] text-[#462D4A]">
                From Requirement to Execution
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#4A412D] leading-relaxed">
                A structured five-stage engineering workflow designed to keep site access, equipment arrangement, and operational timing completely aligned.
              </p>
            </div>
          </div>

          <div className="relative">
            {/* Diagonal Crane Boom & Animated Lifting Cable Spine (Desktop) */}
            <div
              className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-24"
              aria-hidden="true"
            >
              <svg viewBox="0 0 96 900" className="w-full h-full" preserveAspectRatio="none">
                <line x1="28" y1="0" x2="68" y2="900" stroke="#755179" strokeOpacity="0.45" strokeWidth="1.5" />
                <line x1="36" y1="0" x2="76" y2="900" stroke="#B69E6E" strokeOpacity="0.6" strokeWidth="1" />
                <path
                  d="M28 40 L70 90 L32 150 L72 210 L36 280 L74 350 L40 420 L76 490 L44 560 L78 630 L48 700 L78 780"
                  fill="none"
                  stroke="#B69E6E"
                  strokeOpacity="0.45"
                  strokeWidth="0.9"
                />
              </svg>
              {/* Scroll-linked animated hook indicator (transform-only GPU composited) */}
              <motion.div
                style={{ y: hookTranslateY }}
                className="absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center"
              >
                <div className="w-3 h-3 bg-[#755179] border border-[#D4C09C] rotate-45" />
                <div className="w-px h-10 bg-[#B69E6E]" />
                <div className="w-5 h-5 border border-[#755179] bg-[#F2EDE5] flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-[#B69E6E]" />
                </div>
              </motion.div>
            </div>

            <div className="space-y-10 lg:space-y-12">
              {WORKFLOW_STAGES.map((stage, idx) => {
                const isRight = idx % 2 === 1;
                return (
                  <motion.div
                    key={stage.number}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className={`grid lg:grid-cols-12 gap-6 items-center ${
                      isRight ? '' : ''
                    }`}
                  >
                    <div
                      className={`lg:col-span-5 ${
                        isRight ? 'lg:col-start-8' : 'lg:col-start-1'
                      }`}
                    >
                      <div className="bg-[#F2EDE5] border border-[#D4C09C] p-7 sm:p-8 relative">
                        <div className="flex items-baseline justify-between mb-4 border-b border-[#D4C09C]/80 pb-3">
                          <span className="font-mono-tech text-xs tracking-[0.14em] text-[#7C6E4C]">
                            STAGE {stage.number}
                          </span>
                          <span className="font-display text-4xl text-[#B69E6E] leading-none">
                            {stage.number}
                          </span>
                        </div>
                        <h3 className="font-display text-2xl text-[#462D4A] mb-2.5">
                          {stage.title}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-[#27211C]/85 leading-relaxed mb-4">
                          {stage.description}
                        </p>
                        <ul className="space-y-1.5 text-xs text-[#4A412D]">
                          {stage.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-[#B69E6E] mt-0.5" aria-hidden="true">—</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-[#B69E6E]/50 pt-8">
            <p className="text-sm sm:text-base text-[#4A412D] max-w-xl">
              Have a lifting timeline approaching? Start with a straightforward discussion about your site and load requirements.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('/quote')}
                className="inline-flex items-center gap-3 bg-[#755179] hover:bg-[#5E3F62] text-[#F2EDE5] px-7 py-3.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Start Your Project Discussion</span>
                <ArrowRight className="w-4 h-4 text-[#D4C09C]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/process')}
                className="inline-flex items-center gap-2 border border-[#7C6E4C]/55 hover:border-[#755179] text-[#27211C] px-6 py-3.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Full Work Process</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <BoomDivider tone="light" angleLabel="SECTION 07 · EDITORIAL PORTFOLIO" />

      {/* =================================================================== */}
      {/* SECTION 07: PROJECT SHOWCASE — LIFTING IN ACTION                     */}
      {/* =================================================================== */}
      <section className="relative bg-[#F2EDE5] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C] mb-3">
                07 · PROJECT SHOWCASE
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.06] text-[#462D4A]">
                Lifting in Action
              </h2>
            </div>
            <div className="lg:text-right space-y-2 max-w-md">
              <p className="text-xs font-mono-tech text-[#7C6E4C]">
                SAMPLE PORTFOLIO FORMAT · READY FOR APPROVED PROJECT PHOTOGRAPHY
              </p>
              <button
                type="button"
                onClick={() => navigate('/projects')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#755179] hover:text-[#462D4A] cursor-pointer"
              >
                <span>View Full Project Portfolio</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Editorial Architectural Masonry-Inspired Layout (No Uniform Card Grid) */}
          <div className="space-y-12">
            {/* Lead Oversized Full-Width Architectural Entry */}
            <article className="group grid lg:grid-cols-12 gap-0 items-stretch bg-[#E7E0D4] border border-[#D4C09C]">
              <div className="lg:col-span-8 relative aspect-[16/9] lg:aspect-auto min-h-[300px]">
                <EditorialImage
                  src={PROJECTS[0].image}
                  alt={PROJECTS[0].imageAlt}
                  className="w-full h-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-5 left-5 font-display text-6xl text-[#F2EDE5]/90 drop-shadow leading-none">
                  {PROJECTS[0].number}
                </span>
              </div>
              <div className="lg:col-span-4 p-8 lg:p-10 flex flex-col justify-between bg-[#E7E0D4]">
                <div className="space-y-4">
                  <div className="text-xs text-[#7C6E4C] flex flex-wrap items-center gap-2">
                    <span>{PROJECTS[0].industry}</span>
                    <span aria-hidden="true">·</span>
                    <span>Sample Showcase</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#462D4A] leading-snug">
                    {PROJECTS[0].title}
                  </h3>
                  <p className="text-sm text-[#4A412D] leading-relaxed">
                    {PROJECTS[0].summary}
                  </p>
                  <p className="font-mono-tech text-[11px] text-[#7C6E4C] pt-2">
                    {PROJECTS[0].serviceCategory}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(`/projects/${PROJECTS[0].slug}`)}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#755179] hover:text-[#462D4A] cursor-pointer w-fit"
                >
                  <span>Inspect Project Brief</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Asymmetric Pair: Tall Vertical Industrial Frame + Offset Wide Frame */}
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Project 02 (Tall Offset) */}
              <article className="lg:col-span-5 group">
                <div className="relative aspect-[4/5] clip-boom-tr border border-[#B69E6E]/45">
                  <EditorialImage
                    src={PROJECTS[1].image}
                    alt={PROJECTS[1].imageAlt}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute bottom-0 left-0 bg-[#462D4A] text-[#F2EDE5] px-5 py-3">
                    <span className="font-mono-tech text-xs text-[#D4C09C]">
                      {PROJECTS[1].number} · SAMPLE SHOWCASE
                    </span>
                  </div>
                </div>
                <div className="pt-5 space-y-2.5">
                  <p className="text-xs text-[#7C6E4C]">
                    {PROJECTS[1].industry} · {PROJECTS[1].serviceCategory}
                  </p>
                  <h3 className="font-display text-2xl text-[#462D4A]">
                    {PROJECTS[1].title}
                  </h3>
                  <p className="text-sm text-[#4A412D] leading-relaxed">
                    {PROJECTS[1].summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate(`/projects/${PROJECTS[1].slug}`)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#755179] hover:text-[#462D4A] pt-1 cursor-pointer"
                  >
                    <span>View Project Details</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>

              {/* Stacked Right Editorial Column: Project 03 + Project 04 */}
              <div className="lg:col-span-7 space-y-10 lg:pt-12">
                {[PROJECTS[2], PROJECTS[3]].map((proj) => (
                  <article
                    key={proj.slug}
                    className="group grid sm:grid-cols-12 gap-6 items-center border-t border-[#D4C09C] pt-8"
                  >
                    <div className="sm:col-span-6 relative aspect-[4/3] border border-[#D4C09C]">
                      <EditorialImage
                        src={proj.image}
                        alt={proj.imageAlt}
                        className="w-full h-full"
                        imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="sm:col-span-6 space-y-2.5">
                      <span className="font-mono-tech text-xs text-[#B69E6E]">
                        {proj.number} · SAMPLE SHOWCASE
                      </span>
                      <h3 className="font-display text-2xl text-[#462D4A] leading-snug">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-[#7C6E4C]">
                        {proj.industry} · {proj.serviceCategory}
                      </p>
                      <p className="text-sm text-[#4A412D] leading-relaxed">
                        {proj.summary}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate(`/projects/${proj.slug}`)}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#755179] hover:text-[#462D4A] pt-1 cursor-pointer"
                      >
                        <span>View Project Details</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 08: WHY CHOOSE OUR CRANE RENTAL SERVICES — DEEP AUBERGINE    */}
      {/* =================================================================== */}
      <section className="relative bg-[#755179] text-[#F2EDE5] py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-blueprint-dark pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Left Dominant Heading + Asymmetric Industrial Photograph */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="font-mono-tech text-xs tracking-[0.16em] text-[#D4C09C] mb-3">
                  08 · WHY KESTREL LIFTING
                </p>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.8rem] leading-[1.0] tracking-tight">
                  The Difference Is in the Details.
                </h2>
              </div>
              <p className="text-base text-[#F2EDE5]/85 leading-relaxed">
                Demanding projects rely on clear communication, thoughtful equipment selection, and careful preparation before a single load leaves the ground.
              </p>
              <div className="relative aspect-[4/5] clip-boom-bl border border-[#D4C09C]/40">
                <EditorialImage
                  src={IMAGES.equipmentRelocation}
                  alt="Mobile hydraulic crane lifting a heavy industrial generator assembly in an expansive plant complex"
                  className="w-full h-full"
                />
              </div>
            </div>

            {/* Right Staggered Editorial Reason Blocks */}
            <div className="lg:col-span-7 lg:pt-8 space-y-5">
              {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.number}
                  className={`border-t border-[#D4C09C]/35 pt-6 pb-2 grid sm:grid-cols-12 gap-4 items-baseline ${
                    idx % 2 === 1 ? 'sm:pl-8' : ''
                  }`}
                >
                  <span className="sm:col-span-2 font-display text-3xl text-[#D4C09C]">
                    {pillar.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-lg sm:text-xl font-semibold text-[#F2EDE5]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-[15px] text-[#E7E0D4]/85 leading-relaxed max-w-xl">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 09: INTERACTIVE PROJECT REQUIREMENT PLANNER                  */}
      {/* =================================================================== */}
      <section
        id="requirement-planner"
        className="relative bg-[#E7E0D4] py-20 lg:py-28 border-t border-[#B69E6E]/40"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Split: Headline, Industrial Visual & Direct Contact */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-[#462D4A] text-[#F2EDE5] p-8 sm:p-10">
              <div className="space-y-5">
                <p className="font-mono-tech text-xs tracking-[0.16em] text-[#D4C09C]">
                  09 · PROJECT REQUIREMENT PLANNER
                </p>
                <h2 className="font-display text-4xl sm:text-5xl leading-[1.04]">
                  What Do You Need to Lift?
                </h2>
                <p className="text-sm sm:text-base text-[#E7E0D4]/85 leading-relaxed">
                  Share your project location, material or equipment brief, and target schedule. Our team reviews every enquiry directly to align the right crane support.
                </p>
              </div>

              <div className="my-8 relative aspect-[16/10] clip-boom-tr border border-[#B69E6E]/45">
                <EditorialImage
                  src={IMAGES.structuralSteel}
                  alt="Crane hoisting a steel structural component into a building framework"
                  className="w-full h-full"
                />
              </div>

              <div className="space-y-3 border-t border-[#D4C09C]/25 pt-5 text-sm">
                <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[#D4C09C]">
                  PREFER DIRECT COORDINATION?
                </p>
                <div className="flex flex-wrap gap-5">
                  <a
                    href={COMPANY.phoneHref}
                    className="inline-flex items-center gap-2 text-[#F2EDE5] hover:text-[#D4C09C] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#B69E6E]" aria-hidden="true" />
                    <span className="font-mono-tech">{COMPANY.phoneDisplay}</span>
                  </a>
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#D4C09C] hover:text-[#F2EDE5] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#B69E6E]" aria-hidden="true" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Split: Clean Requirement Form */}
            <div className="lg:col-span-7 bg-[#F2EDE5] border border-[#D4C09C] p-7 sm:p-10">
              <div className="mb-6 pb-4 border-b border-[#D4C09C]">
                <h3 className="font-display text-2xl text-[#462D4A]">
                  Share Your Lifting Brief
                </h3>
                <p className="text-xs sm:text-sm text-[#7C6E4C] mt-1">
                  All fields marked with * help us review site and equipment requirements efficiently.
                </p>
              </div>
              <RequirementForm ctaLabel="Submit Lifting Requirement" />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 10: FREQUENTLY ASKED QUESTIONS — TECHNICAL DOCUMENT LAYOUT   */}
      {/* =================================================================== */}
      <section className="relative bg-[#F2EDE5] py-20 lg:py-28 border-t border-[#D4C09C]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Left Sticky Document Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div>
                <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C] mb-3">
                  10 · TECHNICAL REFERENCE &amp; FAQ
                </p>
                <h2 className="font-display text-4xl sm:text-5xl leading-[1.06] text-[#462D4A]">
                  Questions Before Your Next Lift?
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#4A412D] leading-relaxed max-w-md">
                Clear, practical answers regarding our crane rental services, site discussions, and how to prepare a lifting enquiry.
              </p>
              <div className="bg-[#E7E0D4] border border-[#D4C09C] p-5">
                <TechnicalCraneBlueprint variant="faq" className="w-full max-w-sm" />
              </div>
              <button
                type="button"
                onClick={() => navigate('/faq')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#755179] hover:text-[#462D4A] cursor-pointer"
              >
                <span>Open Complete FAQ Directory</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Right Technical Document Accordion */}
            <div className="lg:col-span-7 border-t border-[#B69E6E]/60 divide-y divide-[#D4C09C]">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={faq.question} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-start justify-between gap-6 text-left cursor-pointer group"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono-tech text-xs text-[#B69E6E] shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-base sm:text-lg font-semibold text-[#27211C] group-hover:text-[#755179] transition-colors">
                          {faq.question}
                        </span>
                      </div>
                      <span className="mt-1 shrink-0 text-[#755179]">
                        {isOpen ? (
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pl-9 pr-6 pt-3 text-sm sm:text-[15px] text-[#4A412D] leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 11: STRONG FINAL CONVERSION SECTION                          */}
      {/* =================================================================== */}
      <section className="relative bg-[#2C1B30] text-[#F2EDE5] py-24 lg:py-36 overflow-hidden">
        {/* Background Crane Photograph with Deep Aubergine Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <EditorialImage
            src={IMAGES.infrastructureBridge}
            alt="Heavy lattice-boom cranes lifting a monumental structural bridge girder at dusk"
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-[#462D4A]/82" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2C1B30] via-transparent to-[#2C1B30]/75" />
        </div>

        {/* Subtle Vertical Lifting Cable Motion Graphics */}
        <div className="pointer-events-none absolute inset-y-0 right-12 lg:right-24 hidden md:flex gap-5 opacity-45" aria-hidden="true">
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-full bg-gradient-to-b from-transparent via-[#D4C09C] to-transparent"
          />
          <motion.div
            animate={{ y: [10, -8, 10] }}
            transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-full bg-gradient-to-b from-transparent via-[#B69E6E] to-transparent"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-4xl space-y-6 border-t border-[#B69E6E]/50 pt-10">
            <p className="font-mono-tech text-xs tracking-[0.18em] text-[#D4C09C]">
              READY TO PLAN YOUR NEXT LIFT
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[4.1rem] leading-[1.02] tracking-tight">
              Your Next Project Needs the Right Lifting Partner.
            </h2>
            <p className="text-base sm:text-lg text-[#E7E0D4]/90 max-w-2xl leading-relaxed">
              Tell us about your construction, industrial or infrastructure requirements. Let&apos;s discuss a crane rental solution suited to your project.
            </p>
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/quote')}
                className="inline-flex items-center gap-3 bg-[#B69E6E] hover:bg-[#D4C09C] text-[#27211C] px-8 py-4 text-sm font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-3 border border-[#D4C09C]/65 hover:border-[#D4C09C] hover:bg-[#F2EDE5]/10 text-[#F2EDE5] px-8 py-4 text-sm font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Contact Our Team</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
