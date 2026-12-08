import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { COMPANY } from '../data/siteData';

interface RouterContextValue {
  path: string;
  navigate: (to: string, options?: { preselectedService?: string }) => void;
  preselectedService: string;
  setPreselectedService: (service: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizePath(raw: string): string {
  const clean = raw.split('?')[0].split('#')[0];
  if (!clean || clean === '/') return '/';
  return clean.endsWith('/') ? clean.slice(0, -1) : clean;
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [path, setPath] = useState<string>(() => normalizePath(window.location.pathname));
  const [preselectedService, setPreselectedService] = useState<string>('');

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string, options?: { preselectedService?: string }) => {
    if (options?.preselectedService !== undefined) {
      setPreselectedService(options.preselectedService);
    }

    if (to.startsWith('#')) {
      const target = document.getElementById(to.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    const [pathnamePart, hashPart] = to.split('#');
    const normalized = normalizePath(pathnamePart || '/');

    if (normalized !== path) {
      window.history.pushState({}, '', to);
      setPath(normalized);
    }

    if (hashPart) {
      window.setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [path]);

  return (
    <RouterContext.Provider value={{ path, navigate, preselectedService, setPreselectedService }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used inside RouterProvider');
  return ctx;
}

export function usePageSEO(title: string, description: string) {
  useEffect(() => {
    const fullTitle = title.includes(COMPANY.name) ? title : `${title} | ${COMPANY.name}`;
    document.title = fullTitle;

    const updateMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | HTMLLinkElement | null;
      if (!el && selector.startsWith('link[rel="canonical"]')) {
        el = document.createElement('link');
        el.setAttribute('rel', 'canonical');
        document.head.appendChild(el);
      }
      if (el) {
        el.setAttribute(attr, value);
      }
    };

    updateMeta('meta[name="description"]', 'content', description);
    updateMeta('meta[property="og:title"]', 'content', fullTitle);
    updateMeta('meta[property="og:description"]', 'content', description);
    updateMeta('meta[name="twitter:title"]', 'content', fullTitle);
    updateMeta('meta[name="twitter:description"]', 'content', description);
    updateMeta('link[rel="canonical"]', 'href', window.location.origin + window.location.pathname);
  }, [title, description]);
}
