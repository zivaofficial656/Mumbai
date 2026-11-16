import React from 'react';
import { Link } from 'react-router-dom';
import { GUIDES_DATA } from '../../data/guides';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Clock, ArrowRight, Sparkles } from 'lucide-react';

export const GuidesPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Breadcrumb items={[{ label: 'Etiquette & Guides' }]} />

      <div className="mt-4 mb-12">
        <SectionHeading
          subtitle="Refined Knowledge"
          title="Bangalore Companionship Guides & Etiquette"
          description="Essential reading on fine dining decorum, international corporate delegate hosting, high-society gala standards, and safety principles for an elevated companionship experience in Bengaluru."
          align="left"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {GUIDES_DATA.map((guide) => (
          <article
            key={guide.id}
            className="bg-white rounded-3xl p-7 border border-borderCream hover:border-gold-400 shadow-luxury hover:shadow-luxury-hover transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-burgundy-50 border border-burgundy-200 text-xs font-bold text-burgundy uppercase tracking-wider">
                  {guide.category}
                </span>
                <span className="text-xs text-muted flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{guide.readTime}</span>
                </span>
              </div>

              <h3 className="font-serif text-2xl font-bold text-charcoal hover:text-burgundy transition-colors mb-3">
                <Link to={`/guides/${guide.slug}`}>{guide.title}</Link>
              </h3>

              <p className="text-sm text-muted leading-relaxed mb-6 font-light">
                {guide.summary}
              </p>

              <div className="space-y-1.5 mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-charcoal block">Key Protocol Tips:</span>
                {guide.tips.slice(0, 2).map((tip, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-charcoal">
                    <span className="text-burgundy font-bold">•</span>
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-borderCream flex items-center justify-between">
              <span className="text-xs text-muted">{guide.date}</span>
              <Link
                to={`/guides/${guide.slug}`}
                className="text-xs font-bold uppercase tracking-wider text-burgundy hover:text-burgundy-900 flex items-center gap-1.5 transition-colors"
              >
                <span>Read Full Guide</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-500" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
