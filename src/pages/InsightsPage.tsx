import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { INSIGHTS, InsightArticle } from '../data/siteData';
import { useRouter, usePageSEO } from '../lib/router';
import { Breadcrumbs } from '../components/Layout';
import { EditorialImage } from '../components/Graphics';

export function InsightsPage() {
  usePageSEO(
    'Industrial Insights & Crane Rental Guidance',
    'Practical guides covering crane selection, heavy lifting preparation, industrial machinery movement, structural hoisting, warehouse handling, and infrastructure logistics.'
  );
  const { navigate } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(INSIGHTS.map((a) => a.category)))];
  const filtered =
    selectedCategory === 'All'
      ? INSIGHTS
      : INSIGHTS.filter((a) => a.category === selectedCategory);

  const [featured, ...rest] = filtered;

  return (
    <div className="pt-24 bg-[#E7E0D4]">
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-8 pb-12">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Insights' }]} />

        <div className="mt-10 grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C]">
              KNOWLEDGE CENTRE · INDUSTRIAL INSIGHTS
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] leading-[1.03] text-[#462D4A]">
              Crane Selection &amp; Heavy Lifting Guidance.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#4A412D] leading-relaxed">
              Practical articles prepared for project managers, civil contractors, and facility engineers planning heavy lifting operations.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter articles by topic"
          className="mt-10 flex flex-wrap gap-2 border-t border-b border-[#B69E6E]/50 py-4"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#755179] text-[#F2EDE5]'
                    : 'bg-[#F2EDE5] text-[#4A412D] hover:bg-[#DDD4C4] border border-[#D4C09C]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pb-24 space-y-16">
        {/* Featured Editorial Banner */}
        {featured && (
          <article className="group grid lg:grid-cols-12 bg-[#F2EDE5] border border-[#D4C09C]">
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto min-h-[300px]">
              <EditorialImage
                src={featured.image}
                alt={featured.imageAlt}
                loading="eager"
                className="w-full h-full"
                imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
              <div className="space-y-4">
                <p className="text-xs text-[#7C6E4C]">
                  {featured.category} · {featured.readTime}
                </p>
                <h2 className="font-display text-3xl text-[#462D4A] leading-snug">
                  {featured.title}
                </h2>
                <p className="text-sm sm:text-base text-[#4A412D] leading-relaxed">
                  {featured.excerpt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/insights/${featured.slug}`)}
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#755179] hover:text-[#462D4A] cursor-pointer w-fit"
              >
                <span>Read Editorial Guide</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        )}

        {/* Remaining Articles */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {rest.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col justify-between border-t border-[#B69E6E]/60 pt-6"
            >
              <div className="space-y-4">
                <div className="aspect-[16/10] border border-[#D4C09C] overflow-hidden">
                  <EditorialImage
                    src={article.image}
                    alt={article.imageAlt}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="text-xs text-[#7C6E4C]">
                  {article.number} · {article.category} · {article.readTime}
                </p>
                <h3 className="font-display text-2xl text-[#462D4A] leading-snug">
                  {article.title}
                </h3>
                <p className="text-sm text-[#4A412D] leading-relaxed">{article.excerpt}</p>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/insights/${article.slug}`)}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#755179] hover:text-[#462D4A] cursor-pointer w-fit"
              >
                <span>Read Article</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export function InsightDetailPage({ article }: { article: InsightArticle }) {
  usePageSEO(`${article.title} — Insights`, article.excerpt);
  const { navigate } = useRouter();

  return (
    <div className="pt-24 bg-[#E7E0D4]">
      <article className="max-w-[1100px] mx-auto px-6 lg:px-12 pt-8 pb-24">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Insights', to: '/insights' },
            { label: article.category },
          ]}
        />

        <header className="mt-10 space-y-5">
          <p className="text-xs font-mono-tech tracking-[0.14em] text-[#7C6E4C]">
            GUIDE {article.number} · {article.category.toUpperCase()} · {article.readTime.toUpperCase()}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl leading-[1.06] text-[#462D4A]">
            {article.title}
          </h1>
          <p className="text-lg text-[#4A412D] leading-relaxed max-w-3xl">
            {article.excerpt}
          </p>
        </header>

        <div className="mt-10 aspect-[16/9] border border-[#B69E6E]/55 clip-boom-tr">
          <EditorialImage
            src={article.image}
            alt={article.imageAlt}
            loading="eager"
            className="w-full h-full"
          />
        </div>

        <div className="mt-14 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-display text-2xl sm:text-3xl text-[#462D4A]">
                  {sec.heading}
                </h2>
                <p className="text-base text-[#27211C]/85 leading-[1.75]">{sec.body}</p>
              </section>
            ))}

            <div className="pt-6 border-t border-[#D4C09C]">
              <button
                type="button"
                onClick={() => navigate('/insights')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#755179] hover:text-[#462D4A] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to All Insights</span>
              </button>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#F2EDE5] border border-[#D4C09C] p-7 space-y-4">
              <p className="font-mono-tech text-xs tracking-[0.14em] text-[#7C6E4C]">
                KEY TAKEAWAYS
              </p>
              <ul className="space-y-3 text-sm text-[#4A412D] leading-relaxed">
                {article.keyTakeaways.map((kt) => (
                  <li key={kt} className="flex items-start gap-2.5">
                    <span className="text-[#B69E6E]" aria-hidden="true">—</span>
                    <span>{kt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#462D4A] text-[#F2EDE5] p-7 space-y-4">
              <h3 className="font-display text-2xl">Need help planning a lift?</h3>
              <p className="text-sm text-[#E7E0D4]/85 leading-relaxed">
                Share your site location and load brief with our team for practical crane selection advice.
              </p>
              <button
                type="button"
                onClick={() => navigate('/quote')}
                className="w-full inline-flex items-center justify-between bg-[#B69E6E] hover:bg-[#D4C09C] text-[#27211C] px-5 py-3 text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
}
