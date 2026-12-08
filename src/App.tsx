import React from 'react';
import { RouterProvider, useRouter } from './lib/router';
import { SiteHeader, SiteFooter } from './components/Layout';
import { SERVICES, PROJECTS, INSIGHTS } from './data/siteData';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesOverviewPage } from './pages/ServicesOverviewPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { EquipmentPage } from './pages/EquipmentPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { ProjectsPage, ProjectDetailPage } from './pages/ProjectsPage';
import { ProcessPage } from './pages/ProcessPage';
import { QuotePage, ContactPage } from './pages/QuoteContactPages';
import { InsightsPage, InsightDetailPage } from './pages/InsightsPage';
import {
  FaqPage,
  PrivacyPolicyPage,
  TermsPage,
  NotFoundPage,
} from './pages/UtilityPages';

function AppShell() {
  const { path } = useRouter();

  const renderRoute = (): { element: React.ReactNode; darkHero: boolean } => {
    if (path === '/') {
      return { element: <HomePage />, darkHero: true };
    }
    if (path === '/about') {
      return { element: <AboutPage />, darkHero: false };
    }
    if (path === '/services') {
      return { element: <ServicesOverviewPage />, darkHero: false };
    }
    if (path.startsWith('/services/')) {
      const slug = path.replace('/services/', '');
      const matched = SERVICES.find((s) => s.slug === slug);
      if (matched) {
        return { element: <ServiceDetailPage service={matched} />, darkHero: true };
      }
    }
    if (path === '/equipment') {
      return { element: <EquipmentPage />, darkHero: false };
    }
    if (path === '/industries') {
      return { element: <IndustriesPage />, darkHero: false };
    }
    if (path === '/projects') {
      return { element: <ProjectsPage />, darkHero: false };
    }
    if (path.startsWith('/projects/')) {
      const slug = path.replace('/projects/', '');
      const matched = PROJECTS.find((p) => p.slug === slug);
      if (matched) {
        return { element: <ProjectDetailPage project={matched} />, darkHero: false };
      }
    }
    if (path === '/process') {
      return { element: <ProcessPage />, darkHero: false };
    }
    if (path === '/quote') {
      return { element: <QuotePage />, darkHero: false };
    }
    if (path === '/contact') {
      return { element: <ContactPage />, darkHero: false };
    }
    if (path === '/insights') {
      return { element: <InsightsPage />, darkHero: false };
    }
    if (path.startsWith('/insights/')) {
      const slug = path.replace('/insights/', '');
      const matched = INSIGHTS.find((a) => a.slug === slug);
      if (matched) {
        return { element: <InsightDetailPage article={matched} />, darkHero: false };
      }
    }
    if (path === '/faq') {
      return { element: <FaqPage />, darkHero: false };
    }
    if (path === '/privacy-policy') {
      return { element: <PrivacyPolicyPage />, darkHero: false };
    }
    if (path === '/terms') {
      return { element: <TermsPage />, darkHero: false };
    }
    return { element: <NotFoundPage />, darkHero: false };
  };

  const { element, darkHero } = renderRoute();

  return (
    <div className="min-h-screen flex flex-col bg-[#E7E0D4] text-[#27211C]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#462D4A] focus:text-[#F2EDE5] focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to main content
      </a>
      <SiteHeader darkHero={darkHero} />
      <main id="main-content" className="flex-1">
        {element}
      </main>
      <SiteFooter />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
