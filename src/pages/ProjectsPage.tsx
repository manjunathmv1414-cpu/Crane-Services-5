import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectEntry } from '../data/siteData';
import { useRouter, usePageSEO } from '../lib/router';
import { Breadcrumbs } from '../components/Layout';
import { EditorialImage } from '../components/Graphics';

export function ProjectsPage() {
  usePageSEO(
    'Project Showcase — Lifting in Action',
    'Browse sample crane rental project briefs illustrating our industrial, construction, warehouse, and civil infrastructure lifting coordination.'
  );
  const { navigate } = useRouter();
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');

  const industryOptions = ['All', ...Array.from(new Set(PROJECTS.map((p) => p.industry)))];
  const filtered =
    selectedIndustry === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.industry === selectedIndustry);

  return (
    <div className="pt-24 bg-[#E7E0D4]">
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-8 pb-12">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Projects' }]} />

        <div className="mt-10 grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C]">
              EDITORIAL PORTFOLIO · SAMPLE SHOWCASE FORMAT
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] leading-[1.03] text-[#462D4A]">
              Lifting in Action
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#4A412D] leading-relaxed">
              The entries below are clearly labelled sample portfolio layouts prepared during development to demonstrate how verified completed projects and approved photography are presented.
            </p>
          </div>
        </div>

        {/* Interactive Industry Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by industry"
          className="mt-10 flex flex-wrap items-center gap-2 border-t border-b border-[#B69E6E]/50 py-4"
        >
          {industryOptions.map((ind) => {
            const active = selectedIndustry === ind;
            return (
              <button
                key={ind}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedIndustry(ind)}
                className={`px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#755179] text-[#F2EDE5]'
                    : 'bg-[#F2EDE5] text-[#4A412D] hover:bg-[#DDD4C4] border border-[#D4C09C]'
                }`}
              >
                {ind}
              </button>
            );
          })}
        </div>
      </section>

      {/* Masonry-Inspired Asymmetric Editorial Grid */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pb-24">
        <div className="grid lg:grid-cols-12 gap-10">
          {filtered.map((proj, idx) => {
            const spanClass =
              idx === 0 && filtered.length > 2
                ? 'lg:col-span-12'
                : idx % 3 === 1
                  ? 'lg:col-span-5'
                  : 'lg:col-span-7';

            const aspectClass =
              idx === 0 && filtered.length > 2
                ? 'aspect-[16/9] lg:aspect-[21/9]'
                : idx % 3 === 1
                  ? 'aspect-[4/5]'
                  : 'aspect-[16/10]';

            return (
              <article key={proj.slug} className={`${spanClass} group`}>
                <div className={`relative ${aspectClass} border border-[#B69E6E]/50 overflow-hidden`}>
                  <EditorialImage
                    src={proj.image}
                    alt={proj.imageAlt}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-4 left-4 bg-[#2C1B30]/85 text-[#D4C09C] px-3 py-1 font-mono-tech text-xs">
                    {proj.number} · SAMPLE SHOWCASE
                  </div>
                </div>

                <div className="pt-5 grid sm:grid-cols-12 gap-4 items-start">
                  <div className="sm:col-span-9 space-y-2">
                    <p className="text-xs text-[#7C6E4C]">
                      {proj.industry} · {proj.serviceCategory} · {proj.location}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl text-[#462D4A] leading-snug">
                      {proj.title}
                    </h2>
                    <p className="text-sm text-[#4A412D] leading-relaxed max-w-2xl">
                      {proj.summary}
                    </p>
                  </div>
                  <div className="sm:col-span-3 sm:text-right pt-1">
                    <button
                      type="button"
                      onClick={() => navigate(`/projects/${proj.slug}`)}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#755179] hover:text-[#462D4A] cursor-pointer whitespace-nowrap"
                    >
                      <span>Project Brief</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function ProjectDetailPage({ project }: { project: ProjectEntry }) {
  usePageSEO(
    `${project.title} — Project Showcase`,
    project.summary
  );
  const { navigate } = useRouter();

  return (
    <div className="pt-24 bg-[#E7E0D4]">
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-8 pb-20">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Projects', to: '/projects' },
            { label: project.title },
          ]}
        />

        <div className="mt-10 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C]">
              PROJECT {project.number} · SAMPLE PORTFOLIO PLACEHOLDER
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.04] text-[#462D4A]">
              {project.title}
            </h1>
          </div>
          <div className="lg:col-span-4 space-y-2 text-sm border-t lg:border-t-0 lg:border-l border-[#B69E6E]/60 pt-4 lg:pt-0 lg:pl-6">
            <div>
              <span className="font-mono-tech text-[11px] text-[#7C6E4C] block">INDUSTRY</span>
              <span className="font-medium text-[#27211C]">{project.industry}</span>
            </div>
            <div>
              <span className="font-mono-tech text-[11px] text-[#7C6E4C] block">SERVICE CATEGORY</span>
              <span className="font-medium text-[#27211C]">{project.serviceCategory}</span>
            </div>
            <div>
              <span className="font-mono-tech text-[11px] text-[#7C6E4C] block">LOCATION</span>
              <span className="font-medium text-[#27211C]">{project.location}</span>
            </div>
          </div>
        </div>

        <div className="mt-10 aspect-[16/9] border border-[#B69E6E]/55 clip-boom-tr">
          <EditorialImage
            src={project.image}
            alt={project.imageAlt}
            loading="eager"
            className="w-full h-full"
          />
        </div>

        <div className="mt-14 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-3xl text-[#462D4A]">Scope &amp; Approach</h2>
            <p className="text-base text-[#27211C]/85 leading-relaxed">{project.summary}</p>
            <p className="text-base text-[#4A412D] leading-relaxed">{project.scopeDetails}</p>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => navigate('/projects')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#755179] hover:text-[#462D4A] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Project Portfolio</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F2EDE5] border border-[#D4C09C] p-8 space-y-6">
            <h3 className="font-display text-2xl text-[#462D4A]">Key Lifting Considerations</h3>
            <ul className="space-y-3 text-sm text-[#4A412D]">
              {project.considerations.map((c) => (
                <li key={c} className="flex items-start gap-2.5">
                  <span className="text-[#B69E6E]" aria-hidden="true">—</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-[#D4C09C] space-y-3">
              <button
                type="button"
                onClick={() => navigate('/quote', { preselectedService: project.serviceCategory })}
                className="w-full inline-flex items-center justify-between bg-[#755179] hover:bg-[#5E3F62] text-[#F2EDE5] px-5 py-3.5 text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Discuss a Similar Project</span>
                <ArrowRight className="w-4 h-4 text-[#D4C09C]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate(`/services/${project.serviceSlug}`)}
                className="w-full inline-flex items-center justify-between border border-[#7C6E4C]/50 hover:border-[#755179] text-[#27211C] px-5 py-3 text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>Explore {project.serviceCategory}</span>
                <ArrowUpRight className="w-4 h-4 text-[#755179]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
