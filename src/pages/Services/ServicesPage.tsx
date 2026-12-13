import React, { useState, lazy, Suspense } from 'react';
import { SERVICES_DATA } from '../../data/services';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { SectionHeading } from '../../components/common/SectionHeading';

const EnquiryModal = lazy(() =>
  import('../../components/forms/EnquiryModal').then((m) => ({ default: m.EnquiryModal }))
);
import { 
  Utensils, 
  Sparkles, 
  Briefcase, 
  Landmark, 
  Compass, 
  HeartHandshake, 
  CheckCircle2, 
  PhoneCall, 
  ShieldCheck 
} from 'lucide-react';

const serviceIcons: Record<string, React.ReactNode> = {
  Utensils: <Utensils className="w-6 h-6 text-burgundy" />,
  Sparkles: <Sparkles className="w-6 h-6 text-burgundy" />,
  Briefcase: <Briefcase className="w-6 h-6 text-burgundy" />,
  Landmark: <Landmark className="w-6 h-6 text-burgundy" />,
  Compass: <Compass className="w-6 h-6 text-burgundy" />,
  HeartHandshake: <HeartHandshake className="w-6 h-6 text-burgundy" />,
};

export const ServicesPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Breadcrumb items={[{ label: 'Services & Engagements' }]} />

      <div className="mt-4 mb-12">
        <SectionHeading
          subtitle="Curated Adult Engagements"
          title="Mumbai Escort Services &amp; Companion Experiences"
          description="Explore Mumbai escort services and premium escort Mumbai companionship experiences for fine dining, social galas, corporate hospitality, and weekend retreats—governed by mutual consent (18+), applicable laws, and total discretion."
          align="left"
        />
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES_DATA.map((srv) => (
          <div
            key={srv.id}
            className="group bg-white rounded-3xl p-6 sm:p-7 border border-borderCream hover:border-gold-400 shadow-luxury hover:shadow-luxury-hover transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Service Local Image Banner (No Cropping) */}
              <div className="relative h-52 rounded-2xl overflow-hidden mb-5 bg-neutral-900 border border-borderCream flex items-center justify-center">
                <img
                  src={srv.image}
                  alt={`${srv.title} — ${srv.subtitle} in Mumbai`}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain object-center transition-transform duration-500 group-hover:scale-102"
                />
                <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-md border border-gold-300 flex items-center justify-center shadow-md">
                  {serviceIcons[srv.icon] || <Sparkles className="w-5 h-5 text-burgundy" />}
                </div>
              </div>

              <span className="text-[10px] font-bold uppercase tracking-widest text-burgundy block mb-1">
                {srv.subtitle}
              </span>

              <h3 className="font-serif text-2xl font-bold text-black mb-3">
                {srv.title}
              </h3>

              <p className="text-sm text-black leading-relaxed mb-6 font-normal">
                {srv.description}
              </p>

              <div className="space-y-2 mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-black block">Key Highlights:</span>
                {srv.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-black">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold-600 flex-shrink-0 mt-0.5" />
                    <span className="font-semibold text-black">{feat}</span>
                  </div>
                ))}
              </div>

              <div className="p-3.5 bg-ivory-100 rounded-2xl border border-borderCream mb-6 text-xs text-black">
                <strong className="text-black font-bold">Ideal For:</strong> {srv.idealFor}
              </div>
            </div>

            <div className="pt-4 border-t border-borderCream flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-black block">Fee Guide</span>
                <span className="text-xs font-bold text-burgundy">{srv.pricingEstimate}</span>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-5 py-2.5 rounded-full bg-burgundy hover:bg-burgundy-900 border border-gold-400 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
              >
                Enquire
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Code of Conduct Banner */}
      <div className="mt-16 bg-burgundy-950 bg-gradient-to-r from-burgundy-950 via-burgundy to-burgundy-950 rounded-3xl p-8 sm:p-12 text-white border border-gold-400/50 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-300">
            <ShieldCheck className="w-4 h-4 text-gold-400" />
            <span>Strict Legal & Ethical Framework</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Zero Tolerance for Sexual Solicitation or Exploitation
          </h3>
          <p className="text-xs sm:text-sm text-ivory/95 leading-relaxed font-normal">
            All services offered through Love are strictly non-sexual, platonic, and public-venue oriented. Clients attempting to solicit sexual services or violate physical personal space will face immediate termination of service with permanent blacklisting.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-8 py-4 bg-gold-500 hover:bg-gold-600 border border-gold-300 text-black font-bold rounded-full text-xs uppercase tracking-widest transition-all shadow-md hover:shadow-glow-gold flex items-center gap-2 flex-shrink-0"
        >
          <PhoneCall className="w-4 h-4 text-black" />
          <span>Connect with Concierge</span>
        </button>
      </div>

      {isModalOpen && (
        <Suspense fallback={null}>
          <EnquiryModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
};
