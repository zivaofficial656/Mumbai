import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, ArrowUpRight, ShieldAlert, Sparkles, MessageCircle, Phone } from 'lucide-react';
import { Companion } from '../../types';

interface ProfileCardProps {
  companion: Companion;
  className?: string;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ companion, className = '' }) => {
  const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(companion.whatsappMessage)}`;

  return (
    <article
      className={`group relative bg-white rounded-3xl overflow-hidden border border-borderCream hover:border-gold-400 shadow-luxury hover:shadow-luxury-hover transition-all duration-500 flex flex-col ${className}`}
    >
      {/* Large Editorial Portrait Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-charcoal">
        <img
          src={companion.image}
          alt={`Editorial portrait of ${companion.name}`}
          loading="lazy"
          className="w-full h-full object-cover object-top group-hover:scale-108 transition-transform duration-700 ease-out"
        />
        
        {/* Glamorous gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300" />
        <div className="absolute inset-0 bg-gradient-to-b from-burgundy-950/40 via-transparent to-transparent opacity-60 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none z-10">
          <div className="flex flex-col gap-1.5 items-start">
            {companion.isAvailableToday ? (
              <span className="px-2.5 py-1 rounded-full bg-emerald-950/90 backdrop-blur-md border border-emerald-400/80 text-emerald-300 font-bold tracking-wider uppercase text-[9px] shadow-md flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Available Today</span>
              </span>
            ) : (
              <span className="px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-beige font-semibold tracking-wider uppercase text-[9px]">
                Pre-Booking Only
              </span>
            )}
            <span className="px-2.5 py-0.5 rounded-full bg-burgundy-900/90 backdrop-blur-md border border-gold-400/60 text-gold-300 font-semibold tracking-wider uppercase text-[9px]">
              Fictional Demo
            </span>
          </div>

          <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md border border-borderCream text-xs font-bold text-charcoal flex items-center gap-1 shadow-md">
            <Star className="w-3.5 h-3.5 text-gold-500 fill-gold-500" />
            <span>{companion.rating.toFixed(2)}</span>
            <span className="text-[10px] text-muted font-normal">({companion.reviewCount})</span>
          </span>
        </div>

        {/* Bottom Details Overlay over Image */}
        <div className="absolute bottom-3.5 left-4 right-4 text-white z-10">
          <div className="flex items-center gap-2 mb-1 text-xs text-gold-300 font-medium">
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
              <span>{companion.location}, Bangalore</span>
            </div>
            <span>•</span>
            <span className="px-2 py-0.5 rounded-full bg-black/60 border border-white/20 text-white font-bold text-[10px]">
              {companion.age} Yrs (18+)
            </span>
          </div>

          <h3 className="font-serif text-2xl font-bold tracking-tight text-white group-hover:text-gold-200 transition-colors leading-tight">
            {companion.name}
          </h3>
          <p className="text-xs text-beige/90 line-clamp-1 italic mt-0.5 font-light">
            "{companion.tagline}"
          </p>
        </div>
      </div>

      {/* Card Content & Quick Action Bar */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between bg-gradient-to-b from-white to-ivory-50">
        <div>
          {/* Quick Rate Matrix */}
          <div className="grid grid-cols-2 gap-2 mb-3 p-2.5 rounded-2xl bg-ivory-100/90 border border-borderCream text-center">
            <div>
              <span className="text-[9px] uppercase font-bold tracking-wider text-muted block">Hourly Guide</span>
              <span className="text-xs font-bold text-burgundy">{companion.hourlyRate}</span>
            </div>
            <div className="border-l border-borderCream">
              <span className="text-[9px] uppercase font-bold tracking-wider text-muted block">Dinner Session</span>
              <span className="text-xs font-bold text-charcoal">{companion.rateCard.eveningDinner}</span>
            </div>
          </div>

          {/* Categories Pill list */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {companion.categories.slice(0, 2).map((cat, idx) => (
              <span
                key={idx}
                className="px-2.5 py-0.5 rounded-full bg-beige/50 border border-beige-300 text-[10px] text-charcoal font-medium"
              >
                {cat}
              </span>
            ))}
          </div>

          {/* Short Introduction */}
          <p className="text-xs text-muted leading-relaxed line-clamp-2 mb-3.5 font-light">
            {companion.bio}
          </p>
        </div>

        {/* Action Buttons: Direct WhatsApp + View Profile */}
        <div className="pt-3 border-t border-borderCream space-y-2">
          <div className="flex items-center gap-2">
            {/* Direct WhatsApp Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2 px-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-[11px] font-bold uppercase tracking-wider transition-all shadow-sm flex items-center justify-center gap-1.5"
              title={`WhatsApp inquiry for ${companion.name}`}
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>WhatsApp</span>
            </a>

            {/* Direct Call Concierge */}
            <a
              href="tel:+919876543210"
              className="p-2 rounded-full border border-borderCream bg-ivory-100 hover:bg-beige text-charcoal transition-colors flex items-center justify-center"
              title="Call Concierge Desk"
            >
              <Phone className="w-3.5 h-3.5 text-burgundy" />
            </a>

            {/* View Full Profile */}
            <Link
              to={`/companions/${companion.id}`}
              className="py-2 px-3.5 rounded-full bg-burgundy hover:bg-burgundy-900 border border-gold-400 text-white text-[11px] font-bold uppercase tracking-wider transition-all shadow-sm flex items-center justify-center gap-1"
            >
              <span>Profile</span>
              <ArrowUpRight className="w-3 h-3 text-gold-300" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};
