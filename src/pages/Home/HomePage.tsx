import React, { useState, useMemo, useEffect, useRef, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, MapPin, MessageCircle } from 'lucide-react';
import { HeroSection } from '../../components/home/HeroSection';
import { ProfileCard } from '../../components/profiles/ProfileCard';
import { LocationPillsBar } from '../../components/common/LocationPillsBar';
import { ResponsivePicture } from '../../components/common/ResponsivePicture';
import { COMPANIONS_DATA } from '../../data/companions';
import { LOCATION_OPTIONS } from '../../data/directoryOptions';
import { BRAND_LOGO } from '../../data/images';
import { buildWhatsAppUrl } from '../../components/common/SocialIcons';

const HomeLowerSections = lazy(() =>
  import('../../components/home/HomeLowerSections').then((m) => ({ default: m.HomeLowerSections }))
);
const EnquiryModal = lazy(() =>
  import('../../components/forms/EnquiryModal').then((m) => ({ default: m.EnquiryModal }))
);

export const HomePage: React.FC = () => {
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [loadLowerSections, setLoadLowerSections] = useState(false);
  const lowerAnchorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (loadLowerSections) return;

    let cancelled = false;
    const trigger = () => {
      if (!cancelled) setLoadLowerSections(true);
    };

    const observer =
      typeof IntersectionObserver !== 'undefined' && lowerAnchorRef.current
        ? new IntersectionObserver(
            (entries) => {
              if (entries.some((e) => e.isIntersecting)) {
                trigger();
                observer?.disconnect();
              }
            },
            { rootMargin: '800px 0px' }
          )
        : null;

    if (observer && lowerAnchorRef.current) {
      observer.observe(lowerAnchorRef.current);
    }

    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number })
      .requestIdleCallback;
    const cancelRic = (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;

    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;
    if (typeof ric === 'function') {
      idleId = ric(trigger, { timeout: 1200 });
    } else {
      timerId = setTimeout(trigger, 300);
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      if (idleId !== undefined && typeof cancelRic === 'function') cancelRic(idleId);
      if (timerId !== undefined) clearTimeout(timerId);
    };
  }, [loadLowerSections]);

  const displayedCompanions = useMemo(
    () =>
      selectedLocation === 'all'
        ? COMPANIONS_DATA
        : COMPANIONS_DATA.filter((c) => c.locationSlug === selectedLocation),
    [selectedLocation]
  );

  const selectedLocationName = useMemo(
    () => LOCATION_OPTIONS.find((l) => l.slug === selectedLocation)?.name,
    [selectedLocation]
  );

  return (
    <div className="space-y-12 sm:space-y-20">
      {/* 1. Cinematic Editorial Hero Section */}
      <HeroSection />

      {/* 2. Instant Location Pills Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-3.5 sm:p-4 rounded-3xl border border-gold-300 shadow-luxury">
          <div className="flex items-center justify-between mb-2 px-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-burgundy flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-burgundy" />
              <span>Filter by Mumbai Location:</span>
            </span>
            <Link to="/locations" className="text-[11px] font-bold text-gold-700 hover:text-burgundy uppercase tracking-wider">
              All 10 Locations →
            </Link>
          </div>
          <LocationPillsBar
            activeLocation={selectedLocation}
            onSelectLocation={(slug) => setSelectedLocation(slug)}
          />
        </div>
      </section>

      {/* 3. Primary Companions Directory Feed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-[1px] bg-gold-500"></span>
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-burgundy-700">
                Curated Mumbai Roster
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-black">
              {selectedLocation === 'all'
                ? 'Featured Adult Companions & Escorts'
                : `Companions in ${selectedLocationName}`}
            </h2>
            <p className="text-sm sm:text-base text-black font-normal mt-1.5 max-w-xl">
              Explore call girls in Mumbai, independent escort Mumbai, and private female companion Mumbai profiles for fine dining, society galas, cultural evenings, and executive travel across Mumbai.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={buildWhatsAppUrl('Hello Love, I would like to check availability for today.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#127A3E] hover:bg-[#0E6332] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>Instant WhatsApp</span>
            </a>
            <Link
              to="/companions"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-burgundy hover:bg-burgundy-900 border border-gold-400 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5 text-gold-300" />
            </Link>
          </div>
        </div>

        {/* Directory Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {displayedCompanions.map((comp) => (
            <ProfileCard key={comp.id} companion={comp} />
          ))}
        </div>
      </section>

      {/* 4. VIP Callout Banner (Concierge Direct) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] bg-burgundy-950 bg-gradient-to-r from-burgundy-950 via-burgundy to-burgundy-900 p-8 sm:p-12 border border-gold-500/40 text-white shadow-2xl relative overflow-hidden">
          <div
            className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(169,130,64,0.12) 0%, transparent 70%)' }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-gold-300 text-[10px] font-bold uppercase tracking-widest border border-gold-400/40">
                <Sparkles className="w-3 h-3 text-gold-400" />
                <span>The Sovereign Standard</span>
              </span>

              <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                Discretion. Charisma. Intellectual Resonance.
              </h3>

              <p className="text-sm sm:text-base text-beige/90 leading-relaxed max-w-2xl font-light">
                Whether hosting global founders in Lower Parel or savoring vintage wine in Bandra, our roster provides dignified, magnetic accompaniment across Mumbai.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href={buildWhatsAppUrl('Hello Love Concierge, I would like to consult regarding an upcoming engagement.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3.5 bg-[#127A3E] hover:bg-[#0E6332] text-white font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-md flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Chat on WhatsApp</span>
                </a>
                <button
                  onClick={() => setIsEnquiryModalOpen(true)}
                  className="px-7 py-3.5 bg-gold-500 hover:bg-gold-600 border border-gold-300 text-black font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-md"
                >
                  Request Consultation
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 hidden lg:flex justify-end">
              <div className="w-40 h-40 rounded-full border-2 border-gold-400/60 flex items-center justify-center p-2">
                <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center text-center p-3 border border-gold-300 shadow-xl overflow-hidden">
                  <ResponsivePicture
                    src={BRAND_LOGO}
                    sizes="80px"
                    alt="Love Mumbai Companionship Directory seal"
                    width={160}
                    height={107}
                    loading="lazy"
                    decoding="async"
                    className="w-20 h-20 object-contain object-center"
                  />
                  <span className="text-[9px] uppercase tracking-wider text-black font-bold mt-1">Love</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5–12. Below-the-fold sections deferred past initial paint / loaded in 1 chunk */}
      <div ref={lowerAnchorRef} className="space-y-12 sm:space-y-20">
        {loadLowerSections ? (
          <Suspense fallback={<div className="min-h-[2400px]" aria-hidden="true" />}>
            <HomeLowerSections onOpenEnquiry={() => setIsEnquiryModalOpen(true)} />
          </Suspense>
        ) : (
          <div className="min-h-[2400px]" aria-hidden="true" />
        )}
      </div>

      {/* Global Enquiry Modal (lazy-loaded only when opened) */}
      {isEnquiryModalOpen && (
        <Suspense fallback={null}>
          <EnquiryModal
            isOpen={isEnquiryModalOpen}
            onClose={() => setIsEnquiryModalOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
};
