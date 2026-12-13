import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { LocationCard } from '../locations/LocationCard';
import { CategoryCard } from '../categories/CategoryCard';
import { ResponsivePicture } from '../common/ResponsivePicture';
import { WhyChooseUs } from './WhyChooseUs';
import { HowItWorks } from './HowItWorks';
import { TestimonialsSection } from './TestimonialsSection';
import { FAQAccordion } from './FAQAccordion';
import { ContactCTA } from './ContactCTA';
import { LOCATIONS_DATA } from '../../data/locations';
import { CATEGORIES_DATA } from '../../data/categories';
import { GALLERY_PREVIEW_IMAGES, TOTAL_MANIFEST_IMAGES } from '../../data/galleryPreview';
import { FAQ_DATA } from '../../data/faq';

interface HomeLowerSectionsProps {
  onOpenEnquiry: () => void;
}

export const HomeLowerSections: React.FC<HomeLowerSectionsProps> = ({ onOpenEnquiry }) => {
  return (
    <>
      {/* 5. Mumbai Locations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Mumbai Locations"
          title="Mumbai Escort Services by Location"
          description="Browse female escort and call girl directory listings across our 10 Mumbai & nearby service areas — Andheri, Bandra, Juhu, Powai, Goregaon, Malad, Borivali, Thane, Vashi (Navi Mumbai), and Lower Parel."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LOCATIONS_DATA.map((loc) => (
            <LocationCard key={loc.id} location={loc} />
          ))}
        </div>
      </section>

      {/* 6. Companionship Categories */}
      <section className="bg-gradient-to-b from-beige/20 via-ivory to-beige/20 py-20 border-y border-borderCream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Diverse Engagements"
            title="Mumbai Escort &amp; Companion Categories"
            description="Our Mumbai adult escort directory offers consenting 18+ adults refined female companion introductions tailored to social, culinary, and professional itineraries."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {CATEGORIES_DATA.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Editorial Visual Archive Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-[1px] bg-gold-500"></span>
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-burgundy-700">
                Visual Portfolio Archive
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-black">
              Complete Editorial Gallery
            </h2>
            <p className="text-sm sm:text-base text-black font-normal mt-1.5 max-w-xl">
              Preview our dynamic collection of all {TOTAL_MANIFEST_IMAGES} local high-fashion portraits, galas, and fine dining lifestyle captures across Mumbai.
            </p>
          </div>

          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 px-6 py-3 bg-burgundy hover:bg-burgundy-900 border border-gold-400 text-white rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-md flex-shrink-0"
          >
            <span>View All {TOTAL_MANIFEST_IMAGES} Images in Gallery</span>
            <ArrowRight className="w-4 h-4 text-gold-300" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {GALLERY_PREVIEW_IMAGES.map((img) => (
            <Link
              key={img.id}
              to="/gallery"
              aria-label={`View ${img.title} in gallery`}
              className="group block rounded-2xl overflow-hidden aspect-[3/4] bg-neutral-900 border border-gold-300/80 relative shadow-sm hover:border-gold-400 transition-all"
            >
              <ResponsivePicture
                src={img.path}
                sizes="(max-width: 640px) 180px, (max-width: 1024px) 220px, 190px"
                alt={img.alt}
                width={300}
                height={400}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] font-bold text-white block truncate">
                  {img.title}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. Why Choose Love */}
      <WhyChooseUs />

      {/* 9. How It Works */}
      <HowItWorks />

      {/* 10. Sample Testimonials UI Showcase */}
      <TestimonialsSection />

      {/* 11. Frequently Asked Questions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <SectionHeading
          subtitle="Clarity & Discretion"
          title="Frequently Asked Questions"
          description="Transparent guidance regarding safety protocols, 18+ adult compliance, booking procedures, and our non-sexual platonic code of conduct."
        />
        <FAQAccordion items={FAQ_DATA} />
      </section>

      {/* 12. Contact CTA */}
      <ContactCTA onOpenEnquiry={onOpenEnquiry} />
    </>
  );
};
