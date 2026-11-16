import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, MapPin, AlertCircle, Sparkles } from 'lucide-react';
import { LOCATIONS_DATA } from '../../data/locations';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal text-ivory pt-16 sm:pt-20 pb-12 border-t border-gold-900/40 relative overflow-hidden">
      {/* Decorative ambient glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[300px] bg-burgundy-900/30 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand Presentation (2 Cols) */}
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-full bg-burgundy border border-gold-400 flex items-center justify-center text-gold-300">
                <span className="font-serif text-xl font-bold tracking-tighter italic">BE</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-wider text-white group-hover:text-gold-300 transition-colors leading-none">
                  BANGALORE ELITE
                </span>
                <span className="text-[10px] tracking-[0.28em] text-gold-400 uppercase font-semibold mt-1">
                  Exclusive Companionship Directory
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-beige/80 leading-relaxed max-w-sm font-light">
              Bangalore’s premier high-society companionship directory. Curated introductions for fine dining, cultural galas, executive corporate hospitality, and luxury weekend retreats.
            </p>

            <div className="flex items-center gap-2 text-xs text-gold-400 font-medium">
              <Sparkles className="w-4 h-4 text-gold-400 flex-shrink-0" />
              <span>Strictly Platonic • Consenting Adults (18+) • Total Discretion</span>
            </div>

            <div className="p-4 bg-burgundy-950/70 rounded-2xl border border-burgundy-800/80 text-[11px] text-beige/80 space-y-1.5">
              <div className="flex items-center gap-1.5 text-gold-400 font-bold uppercase tracking-widest text-[10px]">
                <AlertCircle className="w-3.5 h-3.5 text-gold-400" />
                <span>Notice Regarding Demo Listings</span>
              </div>
              All companion profiles currently presented are fictional demo previews designed to showcase our layout. We never represent demo profiles as real individuals or claim unverified credentials.
            </div>
          </div>

          {/* Directory Navigation */}
          <div>
            <h4 className="font-serif text-base font-bold text-gold-400 mb-4 uppercase tracking-widest text-xs">
              Directory
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-beige/70">
              <li>
                <Link to="/companions" className="hover:text-gold-400 transition-colors">
                  Explore Companions
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-gold-400 transition-colors">
                  Companionship Categories
                </Link>
              </li>
              <li>
                <Link to="/locations" className="hover:text-gold-400 transition-colors">
                  Bangalore Enclaves
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-gold-400 transition-colors">
                  Services & Experiences
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-gold-400 transition-colors">
                  About Directory
                </Link>
              </li>
              <li>
                <Link to="/guides" className="hover:text-gold-400 transition-colors">
                  Etiquette Guides
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-gold-400 transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Enclaves */}
          <div>
            <h4 className="font-serif text-base font-bold text-gold-400 mb-4 uppercase tracking-widest text-xs">
              Featured Enclaves
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-beige/70">
              {LOCATIONS_DATA.slice(0, 7).map((loc) => (
                <li key={loc.id}>
                  <Link
                    to={`/locations/${loc.slug}`}
                    className="hover:text-gold-400 transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-400/60"></span>
                    <span>{loc.name}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/locations"
                  className="text-gold-400 hover:text-gold-300 font-semibold text-xs tracking-wider uppercase transition-colors"
                >
                  View All Enclaves →
                </Link>
              </li>
            </ul>
          </div>

          {/* Concierge & Safety Desk */}
          <div>
            <h4 className="font-serif text-base font-bold text-gold-400 mb-4 uppercase tracking-widest text-xs">
              Concierge & Safety
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-beige/70 mb-6">
              <li>
                <Link to="/contact" className="hover:text-gold-400 transition-colors font-medium">
                  Client Concierge Desk
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-gold-400 transition-colors">
                  Privacy & Discretion Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-gold-400 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <a
                  href="mailto:safety@bangalore-elite.in"
                  className="hover:text-gold-400 transition-colors text-gold-400 underline"
                >
                  24/7 Profile Removal Desk
                </a>
              </li>
            </ul>

            <div className="space-y-2 text-xs text-beige/60">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                <span>Lavelle Road & UB City, Bengaluru</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                <span>concierge@bangalore-elite.in</span>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer Box */}
        <div className="mt-8 p-5 rounded-2xl bg-black/40 border border-white/5 text-[11px] text-beige/70 leading-relaxed font-light">
          <p className="font-bold text-gold-300 uppercase tracking-widest text-[10px] mb-1">
            STATUTORY PLATFORM DISCLAIMER & 18+ ADULT COMPLIANCE:
          </p>
          Bangalore Elite operates exclusively as an introductory directory connecting consenting adults for lawful, non-sexual companionship (fine dining, cultural, business, and social events). The platform strictly forbids prostitution, commercial sex work, solicitation, exploitation, and illicit activities under the Immoral Traffic (Prevention) Act and applicable Indian penal laws. All listings are voluntary and non-exclusive. We publish zero personal identity documents without consent and provide immediate removal upon request to safety@bangalore-elite.in.
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-beige/50 gap-4">
          <p>© {new Date().getFullYear()} Bangalore Elite. All Rights Reserved. Exclusivity & Discretion.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-gold-400 transition-colors">
              Privacy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-gold-400 transition-colors">
              Terms
            </Link>
            <Link to="/faq" className="hover:text-gold-400 transition-colors">
              FAQ
            </Link>
            <span className="text-burgundy-300 font-bold px-2 py-0.5 rounded bg-burgundy/40 border border-burgundy-600/50">
              18+ Adults Only
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
