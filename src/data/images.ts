/**
 * Centralized Image Configuration for Love
 * All assets reference optimized local WebP files from /public/images/
 */

import { RESPONSIVE_IMAGE_META } from './responsiveImageMeta';

export const BRAND_LOGO = '/images/love-lady-heart-silhouette-logo.webp';
export const BRAND_LOGO_SRCSET =
  '/images/responsive/love-lady-heart-silhouette-logo-80w.webp 80w, /images/responsive/love-lady-heart-silhouette-logo-160w.webp 160w, /images/responsive/love-lady-heart-silhouette-logo-320w.webp 320w';
export const BRAND_LOGO_AVIF_SRCSET =
  '/images/responsive/love-lady-heart-silhouette-logo-80w.avif 80w, /images/responsive/love-lady-heart-silhouette-logo-160w.avif 160w, /images/responsive/love-lady-heart-silhouette-logo-320w.avif 320w';

export const getResponsiveSrcSet = (imagePath: string): string | undefined => {
  if (!imagePath.startsWith('/images/') || !imagePath.endsWith('.webp')) {
    return undefined;
  }
  if (imagePath === BRAND_LOGO) {
    return BRAND_LOGO_SRCSET;
  }
  const meta = RESPONSIVE_IMAGE_META[imagePath];
  if (meta) {
    return meta.webp;
  }
  const filename = imagePath.slice('/images/'.length);
  const base = filename.slice(0, -'.webp'.length);
  return `/images/responsive/${base}-400w.webp 400w, ${imagePath} 900w`;
};

export const getResponsiveAvifSrcSet = (imagePath: string): string | undefined => {
  if (imagePath === BRAND_LOGO) {
    return BRAND_LOGO_AVIF_SRCSET;
  }
  return RESPONSIVE_IMAGE_META[imagePath]?.avif;
};

export const siteImages = {
  // Brand Identity
  logo: BRAND_LOGO,

  // Hero & Editorial Spotlights
  hero: '/images/mumbai-companion-royal-blue-polka-dot-portrait.webp',
  about: '/images/mumbai-companion-boutique-lounge-casual.webp',
  spotlight: '/images/mumbai-companion-white-evening-gown-gala.webp',

  // Featured Companion Profiles
  companions: {
    aanya: {
      primary: '/images/mumbai-companion-royal-blue-polka-dot-portrait.webp',
      gallery: [
        '/images/mumbai-companion-royal-blue-polka-dot-portrait.webp',
        '/images/mumbai-companion-evening-lounge-portrait.webp',
        '/images/s3.webp',
        '/images/s4.webp',
      ],
    },
    mira: {
      primary: '/images/s27.webp',
      gallery: ['/images/s27.webp', '/images/s28.webp', '/images/s29.webp', '/images/s30.webp'],
    },
    suhana: {
      primary: '/images/mumbai-companion-white-evening-gown-gala.webp',
      gallery: [
        '/images/mumbai-companion-white-evening-gown-gala.webp',
        '/images/mumbai-companion-contemporary-street-style.webp',
        '/images/s34.webp',
        '/images/s35.webp',
      ],
    },
    rhea: {
      primary: '/images/s46.webp',
      gallery: ['/images/s46.webp', '/images/s47.webp', '/images/s48.webp', '/images/s49.webp'],
    },
    tara: {
      primary: '/images/s51.webp',
      gallery: ['/images/s51.webp', '/images/s52.webp', '/images/s53.webp', '/images/s55.webp'],
    },
    kavya: {
      primary: '/images/mumbai-companion-pink-kurti-balcony-portrait.webp',
      gallery: [
        '/images/mumbai-companion-pink-kurti-balcony-portrait.webp',
        '/images/mumbai-companion-thane-ethnic-portrait.webp',
        '/images/mumbai-companion-heritage-terrace-lifestyle.webp',
        '/images/s60.webp',
      ],
    },
    natasha: {
      primary: '/images/mumbai-companion-boutique-lounge-casual.webp',
      gallery: [
        '/images/mumbai-companion-boutique-lounge-casual.webp',
        '/images/mumbai-companion-bandra-cafe-portrait.webp',
        '/images/s62.webp',
        '/images/s66.webp',
      ],
    },
    ananya: {
      primary: '/images/s43.webp',
      gallery: ['/images/s43.webp', '/images/s39.webp', '/images/s41.webp', '/images/s42.webp'],
    },
  },

  // Companionship Categories
  categories: {
    independent: '/images/mumbai-companion-contemporary-street-style.webp',
    social: '/images/mumbai-companion-bandra-cafe-portrait.webp',
    travel: '/images/s14.webp',
    dinner: '/images/mumbai-companion-boutique-lounge-casual.webp',
    event: '/images/mumbai-companion-white-evening-gown-gala.webp',
    professional: '/images/s15.webp',
  },

  // Mumbai Service Locations
  locations: {
    andheri: '/images/s7.webp',
    bandra: '/images/mumbai-companion-evening-lounge-portrait.webp',
    juhu: '/images/s9.webp',
    powai: '/images/s6.webp',
    goregaon: '/images/s12.webp',
    malad: '/images/s16.webp',
    borivali: '/images/s18.webp',
    thane: '/images/mumbai-companion-thane-ethnic-portrait.webp',
    vashi: '/images/s13.webp',
    lowerParel: '/images/s8.webp',
  },

  // Bespoke Services
  services: {
    fineDining: '/images/mumbai-companion-bandra-cafe-portrait.webp',
    socialGalas: '/images/mumbai-companion-white-evening-gown-gala.webp',
    corporateHospitality: '/images/s22.webp',
    culturalHeritage: '/images/mumbai-companion-pink-kurti-balcony-portrait.webp',
    weekendRetreats: '/images/s24.webp',
    privateCelebrations: '/images/mumbai-companion-heritage-terrace-lifestyle.webp',
  },

  // Editorial Guides
  guides: {
    fineDiningEtiquette: '/images/s26.webp',
    corporateConventions: '/images/s31.webp',
    luxuryRetreats: '/images/s32.webp',
    safetyStandards: '/images/s36.webp',
  },
};
