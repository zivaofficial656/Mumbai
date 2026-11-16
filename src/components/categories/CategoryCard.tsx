import React from 'react';
import { Link } from 'react-router-dom';
import { 
  UserCheck, 
  Wine, 
  Compass, 
  Utensils, 
  Sparkles, 
  Briefcase, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { CategoryItem } from '../../types';

interface CategoryCardProps {
  category: CategoryItem;
  className?: string;
}

const iconMap: Record<string, React.ReactNode> = {
  UserCheck: <UserCheck className="w-6 h-6 text-burgundy" />,
  Wine: <Wine className="w-6 h-6 text-burgundy" />,
  Compass: <Compass className="w-6 h-6 text-burgundy" />,
  Utensils: <Utensils className="w-6 h-6 text-burgundy" />,
  Sparkles: <Sparkles className="w-6 h-6 text-burgundy" />,
  Briefcase: <Briefcase className="w-6 h-6 text-burgundy" />,
};

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, className = '' }) => {
  return (
    <article
      className={`group bg-white rounded-3xl p-6 sm:p-7 border border-borderCream hover:border-gold-400 shadow-luxury hover:shadow-luxury-hover transition-all duration-300 flex flex-col justify-between ${className}`}
    >
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="w-14 h-14 rounded-2xl bg-burgundy-50 border border-burgundy-200 flex items-center justify-center group-hover:scale-110 transition-transform">
            {iconMap[category.iconName] || <Sparkles className="w-6 h-6 text-burgundy" />}
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-burgundy-700 bg-burgundy-50 px-2.5 py-1 rounded-full border border-burgundy-200">
            Platonic / 18+
          </span>
        </div>

        <h3 className="font-serif text-2xl font-bold text-charcoal group-hover:text-burgundy transition-colors mb-2">
          {category.name}
        </h3>

        <p className="text-xs font-semibold text-burgundy-700 uppercase tracking-wider mb-3">
          {category.tagline}
        </p>

        <p className="text-sm text-muted leading-relaxed mb-5 font-light">
          {category.description}
        </p>

        <ul className="space-y-2 mb-6">
          {category.features.slice(0, 3).map((feat, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-xs text-charcoal">
              <CheckCircle2 className="w-3.5 h-3.5 text-gold-600 flex-shrink-0 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-4 border-t border-borderCream">
        <Link
          to={`/categories/${category.slug}`}
          className="inline-flex items-center justify-between w-full text-xs font-bold uppercase tracking-widest text-burgundy group-hover:text-burgundy-900 transition-colors"
        >
          <span>Explore Category</span>
          <ArrowRight className="w-4 h-4 text-gold-500 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </article>
  );
};
