import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Users, ArrowRight, Sparkles } from 'lucide-react';
import { LocationItem } from '../../types';

interface LocationCardProps {
  location: LocationItem;
  className?: string;
}

export const LocationCard: React.FC<LocationCardProps> = ({ location, className = '' }) => {
  return (
    <Link
      to={`/locations/${location.slug}`}
      className={`group relative rounded-3xl overflow-hidden border border-borderCream hover:border-gold-400 bg-white shadow-luxury hover:shadow-luxury-hover transition-all duration-500 flex flex-col ${className}`}
    >
      <div className="relative aspect-[16/11] overflow-hidden bg-charcoal">
        <img
          src={location.image}
          alt={`Bangalore companionship in ${location.name}`}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-burgundy-950/30 via-transparent to-transparent opacity-60" />

        <div className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-burgundy-900/90 backdrop-blur-md border border-gold-400/60 text-gold-300 text-xs font-semibold flex items-center gap-1.5 shadow-md">
          <Users className="w-3.5 h-3.5 text-gold-400" />
          <span>{location.companionCount} Profiles</span>
        </div>

        <div className="absolute bottom-3.5 left-4 right-4 text-white">
          <div className="flex items-center gap-1.5 text-[10px] text-gold-300 uppercase tracking-widest font-bold mb-1">
            <MapPin className="w-3 h-3 text-gold-400" />
            <span>Bangalore Enclave</span>
          </div>
          <h3 className="font-serif text-2xl font-bold group-hover:text-gold-200 transition-colors leading-tight">
            {location.name}
          </h3>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between bg-gradient-to-b from-white to-ivory-50">
        <div>
          <span className="text-xs font-bold text-burgundy block mb-1.5 uppercase tracking-wider">
            {location.tagline}
          </span>
          <p className="text-xs sm:text-sm text-muted line-clamp-2 leading-relaxed font-light">
            {location.description}
          </p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-borderCream flex items-center justify-between text-xs font-medium text-charcoal group-hover:text-burgundy">
          <span className="text-[11px] text-muted italic flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-gold-500" />
            <span>{location.vibe}</span>
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-burgundy">
            <span>Explore Enclave</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </div>
    </Link>
  );
};
