import { ServiceItem } from '../types';
import { siteImages } from './images';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'fine-dining',
    title: 'Fine Dining Accompaniment',
    subtitle: 'Gourmet evenings at Bangalore’s premier culinary tables',
    description: 'Share exceptional gastronomy at Michelin-calibrated dining spaces, chef tables, or bespoke rooftop lounges with an attentive, well-mannered companion who appreciates vintage wines and unhurried dialogue.',
    icon: 'Utensils',
    image: siteImages.services.fineDining,
    features: [
      'Sommelier and wine-pairing conversation',
      'Flawless white-tablecloth etiquette',
      'Curated recommendations for Bangalore’s best dining spots',
      'Tailored dress code from black-tie to smart casual'
    ],
    idealFor: 'Solo gourmets, celebratory milestone dinners, and high-end restaurant exploration.',
    pricingEstimate: 'Starting from ₹4,500 / hour (Min 3 hours)'
  },
  {
    id: 'social-galas',
    title: 'Social Galas & High-Society Events',
    subtitle: 'Graceful attendance at weddings, soirees, and charity auctions',
    description: 'Arrive at grand Indian wedding receptions, society balls, and cultural fundraisers with a captivating companion whose poise, styling, and effortless charisma command natural admiration.',
    icon: 'Sparkles',
    image: siteImages.services.socialGalas,
    features: [
      'Traditional luxury ethnic wear or haute couture cocktail dress',
      'Cultivated conversational ease among prominent circles',
      'Comfortable with media, photography, and high-profile crowds',
      'Charming and gracious co-host presence'
    ],
    idealFor: 'Wedding celebrations, luxury brand launches, charity galas, and art vernissages.',
    pricingEstimate: 'Starting from ₹5,500 / hour (Min 4 hours)'
  },
  {
    id: 'corporate-hospitality',
    title: 'Corporate & Summit Hospitality',
    subtitle: 'Astute representation for conferences and executive dinners',
    description: 'For business leaders, venture capitalists, and foreign visiting delegations needing an articulate companion who navigates tech terminology, boardroom nuance, and executive dinners with discretion.',
    icon: 'Briefcase',
    image: siteImages.services.corporateHospitality,
    features: [
      'Strict client confidentiality and NDA adherence',
      'Understanding of tech startup & corporate ecosystem',
      'Polished executive attire and boardroom decorum',
      'Assistance with hosting international delegates'
    ],
    idealFor: 'Bangalore Tech Summit, venture dinners, investor conclaves, and corporate galas.',
    pricingEstimate: 'Starting from ₹6,500 / hour (Half & Full-day available)'
  },
  {
    id: 'cultural-heritage',
    title: 'Cultural Tours & Theatre Evenings',
    subtitle: 'Art, architecture, and live theatrical performances',
    description: 'Immerse yourself in Bangalore’s thriving artistic heritage. From classical violin performances at Chowdiah Hall to avant-garde dramas at Ranga Shankara and private modern art gallery viewings.',
    icon: 'Landmark',
    image: siteImages.services.culturalHeritage,
    features: [
      'In-depth knowledge of Indian art history and Kannada culture',
      'Patron of performing arts, theatre, and music festivals',
      'Serene, contemplative companionship for heritage walks',
      'Discreet and respectful public presence'
    ],
    idealFor: 'Theatre enthusiasts, cultural tourists, and patrons of the fine arts.',
    pricingEstimate: 'Starting from ₹4,500 / hour (Min 3 hours)'
  },
  {
    id: 'travel-retreats',
    title: 'Luxury Weekend Retreats',
    subtitle: 'Cultured co-travelers for nature reserves and plantation villas',
    description: 'Discover the lush serenity of Coorg, Chikmagalur, Kabini, or the historic architecture of Mysore with a companion who shares your curiosity for nature, wellness, and quiet countryside elegance.',
    icon: 'Compass',
    image: siteImages.services.weekendRetreats,
    features: [
      'Separate luxury suite accommodation mandatory',
      'Coordinated travel itineraries and activity planning',
      'Easy-going, adventurous, and polite demeanor',
      'Experience in high-end resort & safari etiquette'
    ],
    idealFor: 'Weekend road trips, plantation homestays, and wildlife sanctuary tours.',
    pricingEstimate: 'Custom day-rate packages (Advance planning required)'
  },
  {
    id: 'private-dialogue',
    title: 'Bespoke Conversational Companionship',
    subtitle: 'Thoughtful, peaceful dialogue in quiet luxury environments',
    description: 'Sometimes all one seeks is intellectual companionship—someone with genuine warmth, emotional intelligence, and broad worldview to converse with over artisan coffee or peaceful garden walks.',
    icon: 'HeartHandshake',
    image: siteImages.services.privateCelebrations,
    features: [
      'Attentive listening and non-judgmental presence',
      'Rich dialogue spanning books, psychology, travel, and philosophy',
      'Quiet afternoon tea or curated boutique cafe settings',
      'Zero intrusion into personal affairs'
    ],
    idealFor: 'Deep intellectual conversation, unwinding from stress, and philosophical dialogue.',
    pricingEstimate: 'Starting from ₹4,000 / hour (Min 2 hours)'
  }
];
