import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { HomePage } from '../pages/Home/HomePage';

const CompanionsPage = lazy(() =>
  import('../pages/Companions/CompanionsPage').then((m) => ({ default: m.CompanionsPage }))
);
const ProfileDetailsPage = lazy(() =>
  import('../pages/ProfileDetails/ProfileDetailsPage').then((m) => ({ default: m.ProfileDetailsPage }))
);
const CategoriesPage = lazy(() =>
  import('../pages/Categories/CategoriesPage').then((m) => ({ default: m.CategoriesPage }))
);
const CategoryDetailsPage = lazy(() =>
  import('../pages/Categories/CategoryDetailsPage').then((m) => ({ default: m.CategoryDetailsPage }))
);
const LocationsPage = lazy(() =>
  import('../pages/Locations/LocationsPage').then((m) => ({ default: m.LocationsPage }))
);
const LocationDetailsPage = lazy(() =>
  import('../pages/Locations/LocationDetailsPage').then((m) => ({ default: m.LocationDetailsPage }))
);
const ServicesPage = lazy(() =>
  import('../pages/Services/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const AboutPage = lazy(() =>
  import('../pages/About/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const GuidesPage = lazy(() =>
  import('../pages/Guides/GuidesPage').then((m) => ({ default: m.GuidesPage }))
);
const GuideDetailsPage = lazy(() =>
  import('../pages/Guides/GuideDetailsPage').then((m) => ({ default: m.GuideDetailsPage }))
);
const ContactPage = lazy(() =>
  import('../pages/Contact/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const GalleryPage = lazy(() =>
  import('../pages/Gallery/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const FAQPage = lazy(() =>
  import('../pages/FAQ/FAQPage').then((m) => ({ default: m.FAQPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('../pages/Legal/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsConditionsPage = lazy(() =>
  import('../pages/Legal/TermsConditionsPage').then((m) => ({ default: m.TermsConditionsPage }))
);
const NotFoundPage = lazy(() =>
  import('../pages/NotFound/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const RouteFallback: React.FC = () => (
  <div className="min-h-[50vh] flex items-center justify-center bg-ivory">
    <div className="w-8 h-8 rounded-full border-2 border-gold-400 border-t-burgundy animate-spin" aria-label="Loading page" />
  </div>
);

export const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="companions" element={<CompanionsPage />} />
          <Route path="companions/:id" element={<ProfileDetailsPage />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route path="categories/:slug" element={<CategoryDetailsPage />} />
          <Route path="locations" element={<LocationsPage />} />
          <Route path="locations/:slug" element={<LocationDetailsPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="guides" element={<GuidesPage />} />
          <Route path="guides/:slug" element={<GuideDetailsPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="faq" element={<FAQPage />} />
          <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="terms-and-conditions" element={<TermsConditionsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
};
