import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Phone,
  Mail,
  MessageSquare,
  ChevronRight,
} from 'lucide-react';
import { COMPANY, SERVICES } from '../data/siteData';
import { useRouter } from '../lib/router';
import { BrandMark, ServiceLineIcon } from './Graphics';

interface HeaderProps {
  darkHero?: boolean;
}

export function SiteHeader({ darkHero = false }: HeaderProps) {
  const { path, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onEscape);
    };
  }, []);

  const handleLink = (to: string) => {
    setServicesOpen(false);
    setMobileOpen(false);
    navigate(to);
  };

  const isLightText = darkHero && !scrolled;

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Equipment', to: '/equipment' },
    { label: 'Industries', to: '/industries' },
    { label: 'Projects', to: '/projects' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#E7E0D4]/95 backdrop-blur-md border-b border-[#B69E6E]/40 py-3 shadow-[0_6px_28px_rgba(44,27,48,0.08)]'
          : darkHero
            ? 'bg-gradient-to-b from-[#2C1B30]/75 to-transparent py-5'
            : 'bg-[#E7E0D4]/90 backdrop-blur-sm border-b border-[#D4C09C]/60 py-4'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Identity */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLink('/');
          }}
          className={`flex items-center gap-3 whitespace-nowrap shrink-0 group ${
            isLightText ? 'text-[#F2EDE5]' : 'text-[#27211C]'
          }`}
          aria-label="Kestrel Lifting Home"
        >
          <BrandMark className="w-7 h-7 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <span className="font-display text-xl tracking-tight leading-none">
            {COMPANY.name}
          </span>
        </a>

        {/* Zone 2: Primary Navigation */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-7">
          {navItems.slice(0, 2).map((item) => {
            const active = path === item.to;
            return (
              <a
                key={item.to}
                href={item.to}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.to);
                }}
                className={`relative text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 ${
                  isLightText
                    ? active
                      ? 'text-[#D4C09C]'
                      : 'text-[#F2EDE5]/85 hover:text-[#D4C09C]'
                    : active
                      ? 'text-[#755179]'
                      : 'text-[#27211C]/80 hover:text-[#755179]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#B69E6E]" />
                )}
              </a>
            );
          })}

          {/* Crane Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((o) => !o)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`relative inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 cursor-pointer ${
                isLightText
                  ? path.startsWith('/services')
                    ? 'text-[#D4C09C]'
                    : 'text-[#F2EDE5]/85 hover:text-[#D4C09C]'
                  : path.startsWith('/services')
                    ? 'text-[#755179]'
                    : 'text-[#27211C]/80 hover:text-[#755179]'
              }`}
            >
              <span>Crane Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              {path.startsWith('/services') && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#B69E6E]" />
              )}
            </button>

            {servicesOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[680px]">
                <div className="bg-[#F2EDE5] border border-[#B69E6E]/60 shadow-[0_24px_60px_rgba(44,27,48,0.18)] p-6">
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#D4C09C]">
                    <div>
                      <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[#7C6E4C]">
                        EIGHT CORE LIFTING DISCIPLINES
                      </p>
                      <p className="font-display text-lg text-[#27211C] mt-0.5">
                        Crane Rental &amp; Heavy Lifting Services
                      </p>
                    </div>
                    <a
                      href="/services"
                      onClick={(e) => {
                        e.preventDefault();
                        handleLink('/services');
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#755179] hover:text-[#462D4A] whitespace-nowrap"
                    >
                      <span>View All Services</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                    {SERVICES.map((svc) => (
                      <a
                        key={svc.slug}
                        href={`/services/${svc.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLink(`/services/${svc.slug}`);
                        }}
                        className="group flex items-start gap-3 p-2.5 hover:bg-[#E7E0D4] transition-colors"
                      >
                        <span className="text-[#B69E6E] mt-0.5 shrink-0">
                          <ServiceLineIcon type={svc.icon} className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-2">
                            <span className="font-mono-tech text-[11px] text-[#7C6E4C]">
                              {svc.number}
                            </span>
                            <span className="text-xs font-semibold text-[#27211C] group-hover:text-[#755179] transition-colors leading-snug">
                              {svc.title}
                            </span>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {navItems.slice(2).map((item) => {
            const active = path === item.to || (item.to !== '/' && path.startsWith(item.to));
            return (
              <a
                key={item.to}
                href={item.to}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.to);
                }}
                className={`relative text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 ${
                  isLightText
                    ? active
                      ? 'text-[#D4C09C]'
                      : 'text-[#F2EDE5]/85 hover:text-[#D4C09C]'
                    : active
                      ? 'text-[#755179]'
                      : 'text-[#27211C]/80 hover:text-[#755179]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#B69E6E]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/quote"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/quote');
            }}
            className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors ${
              isLightText
                ? 'bg-[#B69E6E] hover:bg-[#D4C09C] text-[#27211C]'
                : 'bg-[#755179] hover:bg-[#5E3F62] text-[#F2EDE5] border border-[#B69E6E]/40'
            }`}
          >
            <span>Request a Quote</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`xl:hidden p-2.5 border transition-colors cursor-pointer ${
              isLightText
                ? 'border-[#D4C09C]/40 text-[#F2EDE5] hover:border-[#D4C09C]'
                : 'border-[#B69E6E]/60 text-[#27211C] hover:border-[#755179]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#F2EDE5] border-t border-[#D4C09C] max-h-[82vh] overflow-y-auto shadow-xl">
          <div className="px-6 py-6 space-y-1">
            <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[#7C6E4C] pb-3 border-b border-[#D4C09C]">
              {COMPANY.descriptor}
            </p>
            {navItems.slice(0, 2).map((item) => (
              <a
                key={item.to}
                href={item.to}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.to);
                }}
                className="block py-3 text-base font-medium text-[#27211C] border-b border-[#D4C09C]/60"
              >
                {item.label}
              </a>
            ))}

            {/* Accordion Services */}
            <div className="border-b border-[#D4C09C]/60">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((o) => !o)}
                className="w-full flex items-center justify-between py-3 text-base font-medium text-[#27211C] cursor-pointer"
              >
                <span>Crane Services</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#755179] transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="pb-3 pl-3 space-y-2">
                  <a
                    href="/services"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLink('/services');
                    }}
                    className="block py-1.5 text-sm font-semibold text-[#755179]"
                  >
                    All Crane Services Overview →
                  </a>
                  {SERVICES.map((svc) => (
                    <a
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLink(`/services/${svc.slug}`);
                      }}
                      className="flex items-baseline gap-2.5 py-1 text-sm text-[#4A412D] hover:text-[#755179]"
                    >
                      <span className="font-mono-tech text-xs text-[#B69E6E]">{svc.number}</span>
                      <span>{svc.title}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {navItems.slice(2).map((item) => (
              <a
                key={item.to}
                href={item.to}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.to);
                }}
                className="block py-3 text-base font-medium text-[#27211C] border-b border-[#D4C09C]/60"
              >
                {item.label}
              </a>
            ))}

            <div className="grid grid-cols-2 gap-3 pt-4">
              <a
                href="/process"
                onClick={(e) => {
                  e.preventDefault();
                  handleLink('/process');
                }}
                className="text-sm text-[#4A412D] hover:text-[#755179]"
              >
                Work Process
              </a>
              <a
                href="/insights"
                onClick={(e) => {
                  e.preventDefault();
                  handleLink('/insights');
                }}
                className="text-sm text-[#4A412D] hover:text-[#755179]"
              >
                Insights &amp; Guides
              </a>
              <a
                href="/faq"
                onClick={(e) => {
                  e.preventDefault();
                  handleLink('/faq');
                }}
                className="text-sm text-[#4A412D] hover:text-[#755179]"
              >
                FAQ
              </a>
              <a
                href={COMPANY.phoneHref}
                className="text-sm font-semibold text-[#755179]"
              >
                {COMPANY.phoneDisplay}
              </a>
            </div>

            <div className="pt-4">
              <a
                href="/quote"
                onClick={(e) => {
                  e.preventDefault();
                  handleLink('/quote');
                }}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#755179] text-[#F2EDE5] px-5 py-3.5 text-sm font-semibold"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="w-4 h-4 text-[#D4C09C]" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export function Breadcrumbs({
  items,
  dark = false,
}: {
  items: { label: string; to?: string }[];
  dark?: boolean;
}) {
  const { navigate } = useRouter();
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={item.label}>
            {idx > 0 && (
              <ChevronRight
                className={`w-3.5 h-3.5 ${dark ? 'text-[#B69E6E]' : 'text-[#7C6E4C]'}`}
                aria-hidden="true"
              />
            )}
            {item.to && !isLast ? (
              <a
                href={item.to}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.to!);
                }}
                className={`transition-colors ${
                  dark
                    ? 'text-[#D4C09C]/80 hover:text-[#F2EDE5]'
                    : 'text-[#7C6E4C] hover:text-[#755179]'
                }`}
              >
                {item.label}
              </a>
            ) : (
              <span
                aria-current="page"
                className={dark ? 'text-[#F2EDE5] font-medium' : 'text-[#27211C] font-medium'}
              >
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

export function SiteFooter() {
  const { navigate } = useRouter();
  const go = (to: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <footer className="bg-[#2C1B30] text-[#E7E0D4] border-t border-[#B69E6E]/35 pb-20 sm:pb-0">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#D4C09C]/20">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={go('/')}
              className="inline-flex items-center gap-3 text-[#F2EDE5]"
            >
              <BrandMark className="w-8 h-8" />
              <span className="font-display text-2xl tracking-tight">{COMPANY.name}</span>
            </a>
            <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[#D4C09C]">
              {COMPANY.descriptor}
            </p>
            <p className="text-sm text-[#E7E0D4]/75 leading-relaxed max-w-sm">
              Professional crane rental and heavy lifting solutions engineered for demanding construction, industrial manufacturing, warehousing, and infrastructure projects.
            </p>
            <div className="pt-2 space-y-2.5 text-sm">
              <a
                href={COMPANY.phoneHref}
                className="flex items-center gap-2.5 text-[#F2EDE5] hover:text-[#D4C09C] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#B69E6E]" aria-hidden="true" />
                <span className="font-mono-tech">{COMPANY.phoneDisplay}</span>
              </a>
              <a
                href={COMPANY.emailHref}
                className="flex items-center gap-2.5 text-[#E7E0D4]/85 hover:text-[#D4C09C] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#B69E6E]" aria-hidden="true" />
                <span>{COMPANY.email}</span>
              </a>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#D4C09C] hover:text-[#F2EDE5] transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-[#B69E6E]" aria-hidden="true" />
                <span>WhatsApp Lifting Enquiry</span>
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-mono-tech text-xs tracking-[0.16em] text-[#D4C09C]">
              CRANE RENTAL SERVICES
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 text-sm">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <a
                    href={`/services/${svc.slug}`}
                    onClick={go(`/services/${svc.slug}`)}
                    className="text-[#E7E0D4]/75 hover:text-[#D4C09C] transition-colors inline-flex items-baseline gap-2"
                  >
                    <span className="font-mono-tech text-[11px] text-[#B69E6E]">{svc.number}</span>
                    <span>{svc.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono-tech text-xs tracking-[0.16em] text-[#D4C09C]">
              COMPANY
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'About Us', to: '/about' },
                { label: 'Services Overview', to: '/services' },
                { label: 'Equipment', to: '/equipment' },
                { label: 'Industries', to: '/industries' },
                { label: 'Projects', to: '/projects' },
                { label: 'Work Process', to: '/process' },
                { label: 'Insights', to: '/insights' },
                { label: 'FAQ', to: '/faq' },
              ].map((link) => (
                <li key={link.to}>
                  <a
                    href={link.to}
                    onClick={go(link.to)}
                    className="text-[#E7E0D4]/75 hover:text-[#D4C09C] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Project Desk Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono-tech text-xs tracking-[0.16em] text-[#D4C09C]">
              PROJECT DESK
            </h3>
            <div className="text-sm text-[#E7E0D4]/75 space-y-1.5">
              <p>{COMPANY.addressLine1}</p>
              <p>{COMPANY.addressLine2}</p>
              <p className="text-xs text-[#D4C09C]/80 pt-1">{COMPANY.hours}</p>
            </div>
            <div className="pt-3 flex flex-col gap-2.5">
              <a
                href="/quote"
                onClick={go('/quote')}
                className="inline-flex items-center justify-center gap-2 bg-[#B69E6E] hover:bg-[#D4C09C] text-[#27211C] px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href="/contact"
                onClick={go('/contact')}
                className="inline-flex items-center justify-center gap-2 border border-[#D4C09C]/40 hover:border-[#D4C09C] text-[#F2EDE5] px-4 py-2.5 text-xs font-medium transition-colors whitespace-nowrap"
              >
                <span>Contact Our Team</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E7E0D4]/60">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="/privacy-policy" onClick={go('/privacy-policy')} className="hover:text-[#D4C09C] transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" onClick={go('/terms')} className="hover:text-[#D4C09C] transition-colors">
              Terms and Conditions
            </a>
            <a href="/sitemap.xml" className="hover:text-[#D4C09C] transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>

      {/* Compact Sticky Mobile Enquiry CTA Bar (<= 56px height) */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-[#462D4A]/95 backdrop-blur-md border-t border-[#B69E6E]/50 px-4 py-2.5 flex items-center gap-2.5">
        <a
          href={COMPANY.phoneHref}
          className="inline-flex items-center justify-center gap-1.5 border border-[#D4C09C]/45 text-[#F2EDE5] px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0"
        >
          <Phone className="w-3.5 h-3.5 text-[#D4C09C]" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href="/quote"
          onClick={go('/quote')}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-[#B69E6E] text-[#27211C] px-4 py-2 text-xs font-semibold whitespace-nowrap"
        >
          <span>Request a Quote</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
