import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { AgeVerificationBanner } from '../common/AgeVerificationBanner';
import { ScrollToTop } from './ScrollToTop';
import { FloatingContactDock } from './FloatingContactDock';
import { LOCATIONS_DATA } from '../../data/locations';
import { CATEGORIES_DATA } from '../../data/categories';
import { COMPANIONS_DATA } from '../../data/companions';
import { GUIDES_DATA } from '../../data/guides';

const BASE_URL = 'https://www.nitiya.online';

function getPageSeo(pathname: string): { title: string; description: string } {
  const defaultSeo = {
    title: 'Love — Premium Companionship Directory | Mumbai',
    description:
      "Love is Mumbai's premier companionship directory for social events, fine dining, corporate hospitality, and travel engagements across Andheri, Bandra, Juhu, Powai, Goregaon, Malad, Borivali, Thane, Vashi (Navi Mumbai), and Lower Parel. Strictly non-sexual companionship.",
  };

  if (pathname === '/') return defaultSeo;
  if (pathname === '/companions') {
    return {
      title: 'Mumbai Companions Directory | Love',
      description:
        'Browse articulate, cultured adult companions in Mumbai across Andheri, Bandra, Juhu, Powai, Goregaon, Malad, Borivali, Thane, Vashi (Navi Mumbai), and Lower Parel.',
    };
  }
  if (pathname === '/locations') {
    return {
      title: 'Mumbai Service Locations | Love',
      description:
        'Explore our 10 curated Mumbai service locations: Andheri, Bandra, Juhu, Powai, Goregaon, Malad, Borivali, Thane, Vashi (Navi Mumbai), and Lower Parel.',
    };
  }
  if (pathname === '/categories') {
    return {
      title: 'Companionship Categories in Mumbai | Love',
      description:
        'Explore specialized platonic companionship categories in Mumbai including dinner, social, event, travel, independent, and professional companions.',
    };
  }
  if (pathname === '/services') {
    return {
      title: 'Companionship Services & Experiences in Mumbai | Love',
      description:
        'Bespoke non-sexual accompaniment across Mumbai for fine dining, social galas, corporate hospitality, cultural evenings, and weekend retreats.',
    };
  }
  if (pathname === '/gallery') {
    return {
      title: 'Editorial Image Gallery — Mumbai | Love',
      description:
        'Explore our editorial portfolio gallery showcasing high-society portraits and lifestyle styling across Mumbai.',
    };
  }
  if (pathname === '/guides') {
    return {
      title: 'Mumbai Companionship Guides & Etiquette | Love',
      description:
        'Guides on fine dining etiquette, corporate summit hosting, luxury weekend retreats, and safety standards in Mumbai.',
    };
  }
  if (pathname === '/about') {
    return {
      title: 'About Love — Mumbai Companionship Directory',
      description:
        'Learn about Love in Mumbai: our strictly platonic, 18+ adult-only standards, discretion commitments, and transparent directory ethos.',
    };
  }
  if (pathname === '/contact') {
    return {
      title: 'Contact Mumbai Concierge | Love',
      description:
        'Connect confidentially with the Love Mumbai concierge desk for schedule alignment, private enquiries, or safety support.',
    };
  }
  if (pathname === '/faq') {
    return {
      title: 'Frequently Asked Questions — Mumbai | Love',
      description:
        'Answers on 18+ compliance, strictly non-sexual companionship standards, venue policies, and booking procedures in Mumbai.',
    };
  }
  if (pathname === '/privacy-policy') {
    return {
      title: 'Privacy Policy | Love Mumbai',
      description:
        'Read how Love protects client discretion, privacy, and personal data across Mumbai enquiries.',
    };
  }
  if (pathname === '/terms-and-conditions') {
    return {
      title: 'Terms & Conditions | Love Mumbai',
      description:
        'Statutory terms, 18+ adult compliance, and non-sexual code of conduct governing Love in Mumbai, Maharashtra.',
    };
  }

  if (pathname.startsWith('/locations/')) {
    const slug = pathname.replace('/locations/', '');
    const loc = LOCATIONS_DATA.find((l) => l.slug === slug);
    if (loc) {
      return {
        title: `Companions in ${loc.name}, Mumbai | Love`,
        description: `${loc.tagline} in ${loc.name}, Mumbai. ${loc.description}`,
      };
    }
  }

  if (pathname.startsWith('/categories/')) {
    const slug = pathname.replace('/categories/', '');
    const cat = CATEGORIES_DATA.find((c) => c.slug === slug);
    if (cat) {
      return {
        title: `${cat.name} in Mumbai | Love`,
        description: `${cat.tagline} in Mumbai. ${cat.description}`,
      };
    }
  }

  if (pathname.startsWith('/companions/')) {
    const id = pathname.replace('/companions/', '');
    const comp = COMPANIONS_DATA.find((c) => c.id === id);
    if (comp) {
      return {
        title: `${comp.name} (${comp.location}, Mumbai) | Love`,
        description: `${comp.tagline} — Available in ${comp.location}, Mumbai for strictly platonic companionship.`,
      };
    }
  }

  if (pathname.startsWith('/guides/')) {
    const slug = pathname.replace('/guides/', '');
    const guide = GUIDES_DATA.find((g) => g.slug === slug);
    if (guide) {
      return {
        title: `${guide.title} | Love Mumbai`,
        description: guide.summary,
      };
    }
  }

  return defaultSeo;
}

export const Layout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description } = getPageSeo(pathname);
    const canonicalUrl = `${BASE_URL}${pathname === '/' ? '/' : pathname}`;

    document.title = title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', canonicalUrl);
    }
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-black selection:bg-burgundy selection:text-white pb-16 sm:pb-0">
      <ScrollToTop />
      <AgeVerificationBanner />
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <FloatingContactDock />
    </div>
  );
};
