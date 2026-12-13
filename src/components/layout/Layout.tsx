import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { AgeVerificationBanner } from '../common/AgeVerificationBanner';
import { ScrollToTop } from './ScrollToTop';
import { FloatingContactDock } from './FloatingContactDock';

const BASE_URL = 'https://www.nitiya.online';

interface PageSeo {
  title: string;
  description: string;
  keywords: string;
  isNotFound?: boolean;
}

const DEFAULT_KEYWORDS =
  'Call Girl Mumbai, Call Girls in Mumbai, Mumbai Adult Escort Directory, Mumbai Escort Services, Female Escort Mumbai, Independent Escort Mumbai, Premium Escort Mumbai, Adult Companion Mumbai, Private Female Companion Mumbai, Mumbai Escort Contact, Mumbai Escort Directory';

async function getPageSeo(rawPathname: string): Promise<PageSeo> {
  const pathname = rawPathname.length > 1 ? rawPathname.replace(/\/+$/, '') : rawPathname;

  const defaultSeo: PageSeo = {
    title: 'Mumbai Adult Escort Directory & Call Girls in Mumbai | Nitiya',
    description:
      'Explore Nitiya, a Mumbai adult escort directory for 18+ consenting adults. Browse independent escort Mumbai, female escort Mumbai, and private female companion profiles across Andheri, Bandra, Juhu, Powai, Goregaon, Malad, Borivali, Thane, Vashi (Navi Mumbai), and Lower Parel.',
    keywords: `${DEFAULT_KEYWORDS}, Andheri, Bandra, Juhu, Powai, Goregaon, Malad, Borivali, Thane, Vashi (Navi Mumbai), Lower Parel`,
  };

  if (pathname === '/') return defaultSeo;
  if (pathname === '/companions') {
    return {
      title: 'Call Girls in Mumbai & Female Escort Directory | Nitiya',
      description:
        'Browse independent escort Mumbai, female escort Mumbai, and private female companion Mumbai profiles across Andheri, Bandra, Juhu, Powai, Goregaon, Malad, Borivali, Thane, Vashi (Navi Mumbai), and Lower Parel for consenting 18+ adults.',
      keywords:
        'Call Girl Mumbai, Call Girls in Mumbai, Female Escort Mumbai, Independent Escort Mumbai, Private Female Companion Mumbai, Mumbai Adult Escort Directory',
    };
  }
  if (pathname === '/locations') {
    return {
      title: 'Mumbai & Nearby Escort Services — 10 Locations | Nitiya',
      description:
        'Explore lawful escort services and female escort listings across 10 locations: Andheri, Bandra, Juhu, Powai, Goregaon, Malad, Borivali, Thane, Vashi (Navi Mumbai), and Lower Parel.',
      keywords:
        'Call Girl in Andheri, Bandra Escort Services, Female Escort Juhu, Powai Escort Services, Goregaon Escort Services, Malad Escort Services, Borivali Escort Services, Thane Escort Services, Vashi Escort Services, Lower Parel Escort Services',
    };
  }
  if (pathname === '/categories') {
    return {
      title: 'Independent & Premium Escort Categories Mumbai | Nitiya',
      description:
        'Explore premium escort Mumbai, independent escort Mumbai, and adult companion Mumbai categories including dinner, social, event, travel, and private female companionship.',
      keywords:
        'Independent Escort Mumbai, Premium Escort Mumbai, Adult Companion Mumbai, Female Escort Mumbai, Mumbai Adult Escort Directory',
    };
  }
  if (pathname === '/services') {
    return {
      title: 'Mumbai Escort Services & Private Companion Booking | Nitiya',
      description:
        'Explore lawful Mumbai escort services and premium escort Mumbai companionship for fine dining, social galas, corporate hospitality, and weekend retreats for consenting 18+ adults.',
      keywords:
        'Mumbai Escort Services, Premium Escort Mumbai, Adult Companion Mumbai, Private Female Companion Mumbai, Mumbai Escort Directory',
    };
  }
  if (pathname === '/gallery') {
    return {
      title: 'Editorial Gallery — Female Escort & Companion Portraits Mumbai | Nitiya',
      description:
        'Explore editorial portraits from our Mumbai adult escort directory showcasing fashion, fine dining, and evening companionship styling across Mumbai.',
      keywords: 'Mumbai Adult Escort Directory, Female Escort Mumbai, Adult Companion Mumbai, Premium Escort Mumbai',
    };
  }
  if (pathname === '/guides') {
    return {
      title: 'Mumbai Adult Companion & Escort Etiquette Guides | Nitiya',
      description:
        'Guides on fine dining etiquette, executive event hosting, weekend retreats, and lawful 18+ adult companionship standards in Mumbai.',
      keywords: 'Mumbai Escort Services, Adult Companion Mumbai, Mumbai Escort Directory',
    };
  }
  if (pathname === '/about') {
    return {
      title: 'About Nitiya — Mumbai Adult Escort & Companion Directory',
      description:
        'Learn about Nitiya, a transparent 18+ Mumbai adult escort directory committed to lawful standards, mutual discretion, and consenting adult companionship.',
      keywords: 'Mumbai Adult Escort Directory, Mumbai Escort Directory, Adult Companion Mumbai, Premium Escort Mumbai',
    };
  }
  if (pathname === '/contact') {
    return {
      title: 'Mumbai Escort Contact & Concierge Enquiries | Nitiya',
      description:
        'Use our Mumbai escort contact desk for confidential 18+ adult companion enquiries, private female companion Mumbai scheduling, or 24-hour profile removal requests.',
      keywords: 'Mumbai Escort Contact, Mumbai Escort Services, Private Female Companion Mumbai, Call Girl Mumbai',
    };
  }
  if (pathname === '/faq') {
    return {
      title: 'Mumbai Adult Escort Directory FAQ & Compliance | Nitiya',
      description:
        'Frequently asked questions about 18+ consenting adult compliance, Mumbai escort services, venue guidelines, and directory transparency.',
      keywords: 'Mumbai Adult Escort Directory, Mumbai Escort Services, Call Girls in Mumbai',
    };
  }
  if (pathname === '/privacy-policy') {
    return {
      title: 'Privacy Policy | Nitiya Mumbai Adult Escort Directory',
      description:
        'Read how Nitiya protects client discretion, privacy, and personal data across Mumbai adult companion enquiries.',
      keywords: 'Mumbai Adult Escort Directory, Mumbai Escort Contact, Privacy Policy',
    };
  }
  if (pathname === '/terms-and-conditions') {
    return {
      title: 'Terms & Conditions | Nitiya Mumbai Adult Escort Directory',
      description:
        'Statutory terms, 18+ consenting adult compliance, and lawful conduct guidelines governing Nitiya in Mumbai, Maharashtra.',
      keywords: 'Mumbai Adult Escort Directory, Terms and Conditions, Mumbai',
    };
  }

  if (pathname.startsWith('/locations/')) {
    const slug = pathname.replace('/locations/', '');
    const { LOCATIONS_DATA } = await import('../../data/locations');
    const loc = LOCATIONS_DATA.find((l) => l.slug === slug);
    if (loc) {
      const shortName = loc.name.replace(/\s*\(.*?\)/g, '');
      return {
        title: `Call Girl in ${shortName} & ${shortName} Escort Services | Nitiya`,
        description: `Explore Female Escort ${shortName}, ${shortName} Escort Services, and adult companionship listings in ${loc.name}. ${loc.tagline} — ${loc.highlight}.`,
        keywords: `Call Girl in ${shortName}, ${shortName} Escort Services, Female Escort ${shortName}, Adult Companion ${shortName}, ${loc.name} Mumbai Escort Directory`,
      };
    }
  }

  if (pathname.startsWith('/categories/')) {
    const slug = pathname.replace('/categories/', '');
    const { CATEGORIES_DATA } = await import('../../data/categories');
    const cat = CATEGORIES_DATA.find((c) => c.slug === slug);
    if (cat) {
      return {
        title: `${cat.name} & Female Escort Mumbai | Nitiya`,
        description: `${cat.tagline} in Mumbai. ${cat.description}`,
        keywords: `${cat.name} Mumbai, Female Escort Mumbai, Adult Companion Mumbai, Premium Escort Mumbai`,
      };
    }
  }

  if (pathname.startsWith('/companions/')) {
    const id = pathname.replace('/companions/', '');
    const { COMPANIONS_DATA } = await import('../../data/companions');
    const comp = COMPANIONS_DATA.find((c) => c.id === id);
    if (comp) {
      return {
        title: `${comp.name} — Private Female Companion in ${comp.location}, Mumbai | Nitiya`,
        description: `${comp.tagline} — Available in ${comp.location}, Mumbai for consenting 18+ adult companionship, dining, and events.`,
        keywords: `${comp.name}, Private Female Companion ${comp.location}, Female Escort ${comp.location} Mumbai, Adult Companion Mumbai`,
      };
    }
  }

  if (pathname.startsWith('/guides/')) {
    const slug = pathname.replace('/guides/', '');
    const { GUIDES_DATA } = await import('../../data/guides');
    const guide = GUIDES_DATA.find((g) => g.slug === slug);
    if (guide) {
      return {
        title: `${guide.title} | Nitiya Mumbai`,
        description: guide.summary,
        keywords: `${guide.category}, Mumbai Escort Services, Adult Companion Mumbai`,
      };
    }
  }

  return {
    title: '404 — Page Not Found | Nitiya Mumbai',
    description: 'The requested page could not be found on Nitiya Mumbai.',
    keywords: DEFAULT_KEYWORDS,
    isNotFound: true,
  };
}

export const Layout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    let active = true;
    getPageSeo(pathname).then(({ title, description, keywords, isNotFound }) => {
      if (!active) return;
      const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
      const canonicalUrl = `${BASE_URL}${normalizedPath}`;

      document.title = title;

      const setMeta = (selector: string, content: string) => {
        const el = document.querySelector(selector);
        if (el) el.setAttribute('content', content);
      };

      setMeta('meta[name="description"]', description);
      setMeta('meta[name="keywords"]', keywords);
      setMeta('meta[property="og:title"]', title);
      setMeta('meta[property="og:description"]', description);
      setMeta('meta[property="og:url"]', canonicalUrl);
      setMeta('meta[name="twitter:title"]', title);
      setMeta('meta[name="twitter:description"]', description);

      let robotsMeta = document.querySelector('meta[name="robots"]');
      if (isNotFound) {
        if (!robotsMeta) {
          robotsMeta = document.createElement('meta');
          robotsMeta.setAttribute('name', 'robots');
          document.head.appendChild(robotsMeta);
        }
        robotsMeta.setAttribute('content', 'noindex, nofollow');
      } else if (robotsMeta) {
        robotsMeta.setAttribute('content', 'index, follow');
      }

      const canonicalEl = document.querySelector('link[rel="canonical"]');
      if (canonicalEl) {
        canonicalEl.setAttribute('href', canonicalUrl);
      }
    });
    return () => {
      active = false;
    };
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
