import React, { useState, lazy, Suspense } from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { CONTACT_PHONE_HREF, TELEGRAM_URL, TelegramIcon, buildWhatsAppUrl } from '../common/SocialIcons';
import { BRAND_LOGO } from '../../data/images';
import { ResponsivePicture } from '../common/ResponsivePicture';

const EnquiryModal = lazy(() =>
  import('../forms/EnquiryModal').then((m) => ({ default: m.EnquiryModal }))
);

export const FloatingContactDock: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Direct WhatsApp concierge link with prefilled enquiry text
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Love Concierge, I would like to check availability and enquire about companions in Mumbai.'
  );

  return (
    <>
      {/* Floating Bottom Bar for Mobile & Desktop */}
      <div className="fixed bottom-4 left-4 right-4 z-40 max-w-xl mx-auto sm:right-6 sm:left-auto sm:mx-0 animate-fade-in">
        <div className="bg-charcoal/95 backdrop-blur-md border border-gold-400/80 rounded-full p-2 shadow-2xl flex items-center justify-between gap-2">
          {/* Direct WhatsApp Concierge Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-2.5 px-2.5 sm:px-3.5 rounded-full bg-[#127A3E] hover:bg-[#0E6332] text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 group min-w-0"
          >
            <MessageCircle className="w-4 h-4 fill-white flex-shrink-0" />
            <span className="truncate">
              <span className="sm:hidden">WhatsApp</span>
              <span className="hidden sm:inline">WhatsApp VIP</span>
            </span>
          </a>

          {/* Direct Telegram Concierge Button */}
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-2.5 px-2.5 sm:px-3.5 rounded-full bg-[#006DA3] hover:bg-[#005885] text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 min-w-0"
            title="Message on Telegram (@Nitiya_online)"
            aria-label="Message on Telegram (@Nitiya_online)"
          >
            <TelegramIcon className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">Telegram</span>
          </a>

          {/* Direct Phone Call Concierge */}
          <a
            href={CONTACT_PHONE_HREF}
            className="flex-1 py-2.5 px-2.5 sm:px-3.5 rounded-full bg-burgundy hover:bg-burgundy-900 border border-gold-400 text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 min-w-0"
          >
            <Phone className="w-4 h-4 text-gold-300 flex-shrink-0" />
            <span className="truncate">Call Desk</span>
          </a>

          {/* Book Online / Enquiry Trigger with Logo */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="w-10 h-10 rounded-full bg-white border border-gold-400 p-1 shadow-md hover:scale-105 transition-all flex items-center justify-center flex-shrink-0 overflow-hidden"
            title="Book Online Enquiry"
            aria-label="Book Online Enquiry"
          >
            <ResponsivePicture
              src={BRAND_LOGO}
              sizes="40px"
              alt="Love Concierge Online Enquiry logo"
              width={160}
              height={107}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain object-center"
            />
          </button>
        </div>
      </div>

      {/* Global Enquiry Modal (lazy-loaded only when opened) */}
      {isModalOpen && (
        <Suspense fallback={null}>
          <EnquiryModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
          />
        </Suspense>
      )}
    </>
  );
};
