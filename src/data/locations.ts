import { LocationItem } from '../types';
import { siteImages } from './images';

export const LOCATIONS_DATA: LocationItem[] = [
  {
    id: 'andheri',
    slug: 'andheri',
    name: 'Andheri',
    tagline: 'Cosmopolitan Lounges & Media District',
    description: 'Vibrant cocktail lounges, five-star airport-corridor hotels, and upscale dining enclaves across Andheri West and East. Ideal for effortless evening socializing.',
    image: siteImages.locations.andheri,
    companionCount: 14,
    vibe: 'Dynamic, Chic & Contemporary',
    popularVenues: ['JW Marriott Sahar', 'The Leela Mumbai', 'Opa! Bar & Cafe', 'Courtyard by Marriott Andheri'],
    highlight: 'Five-star lounge introductions & vibrant evening dining'
  },
  {
    id: 'bandra',
    slug: 'bandra',
    name: 'Bandra',
    tagline: 'Pali Hill Chic & Waterfront Gastronomy',
    description: 'Tree-lined Pali Hill lanes, artisanal European bistros, and Bandstand sea-breeze promenades. The heart of Mumbai’s cosmopolitan social and culinary scene.',
    image: siteImages.locations.bandra,
    companionCount: 18,
    vibe: 'Glamorous, Artistic & Sophisticated',
    popularVenues: ['Taj Lands End', 'Pali Village Cafe', 'Bastian Bandra', 'Bandra Bandstand Promenade'],
    highlight: 'Curated fine dining & stylish social evenings'
  },
  {
    id: 'juhu',
    slug: 'juhu',
    name: 'Juhu',
    tagline: 'Oceanfront Luxury & Cultural Heritage',
    description: 'Iconic beachfront five-star sanctuaries, intimate theatre salons, and serene sunset terraces along Juhu Tara Road.',
    image: siteImages.locations.juhu,
    companionCount: 12,
    vibe: 'Serene, Cultured & Oceanfront',
    popularVenues: ['JW Marriott Juhu', 'Taj Santacruz Lounge', 'Prithvi Theatre Cafe', 'Novotel Juhu Beach'],
    highlight: 'Oceanfront sunset dining & theatre evenings'
  },
  {
    id: 'powai',
    slug: 'powai',
    name: 'Powai',
    tagline: 'Lakeside Boulevards & Executive Hospitality',
    description: 'Neoclassical avenues overlooking Powai Lake, refined culinary terraces, and premier business hotels tailored for executive and founder engagements.',
    image: siteImages.locations.powai,
    companionCount: 11,
    vibe: 'Refined, Lakeside & Executive',
    popularVenues: ['The Westin Mumbai Powai Lake', 'Meluha The Fern', 'Hiranandani Galleria Bistros', 'Powai Lakeside Promenade'],
    highlight: 'Lakeside corporate dinners & tranquil conversations'
  },
  {
    id: 'goregaon',
    slug: 'goregaon',
    name: 'Goregaon',
    tagline: 'Luxury Business Hotels & Convention Suites',
    description: 'Premier five-star hospitality towers and contemporary dining lounges serving Mumbai’s exhibition and corporate convention hub.',
    image: siteImages.locations.goregaon,
    companionCount: 9,
    vibe: 'Modern, Polished & Welcoming',
    popularVenues: ['The Westin Mumbai Garden City', 'Radisson Mumbai Goregaon', 'Oberoi Mall Dining Pavilions'],
    highlight: 'Exhibition delegate hosting & upscale hotel dining'
  },
  {
    id: 'malad',
    slug: 'malad',
    name: 'Malad',
    tagline: 'Modern Bistros & Discreet Urban Lounges',
    description: 'Contemporary dining galleries, private coffee salons, and stylish evening lounges across Mindspace and Malad West.',
    image: siteImages.locations.malad,
    companionCount: 8,
    vibe: 'Contemporary, Relaxed & Discreet',
    popularVenues: ['Mindspace Artisan Cafes', 'Inorbit Dining Terrace', 'Grand Hometel Lounge'],
    highlight: 'Relaxed dinner dates & confidential coffee salons'
  },
  {
    id: 'borivali',
    slug: 'borivali',
    name: 'Borivali',
    tagline: 'Leafy Enclaves & Quiet Social Salons',
    description: 'Tranquil upscale cafes, verdant avenues near Sanjay Gandhi National Park, and refined family-friendly hospitality venues in North Mumbai.',
    image: siteImages.locations.borivali,
    companionCount: 7,
    vibe: 'Calm, Gracious & Approachable',
    popularVenues: ['The Fern Residency Borivali', 'IC Colony Boutique Cafes', 'Eskay Resorts Lounge'],
    highlight: 'Unhurried afternoon tea & serene evening dining'
  },
  {
    id: 'thane',
    slug: 'thane',
    name: 'Thane',
    tagline: 'Lake City Luxury & Cultural Retreats',
    description: 'Expansive botanical boulevards, five-star hospitality venues, and scenic lakeside dining across Thane West and Ghodbunder Road.',
    image: siteImages.locations.thane,
    companionCount: 10,
    vibe: 'Aristocratic, Scenic & Gracious',
    popularVenues: ['Vivanta Thane', 'Planet Hollywood Thane', 'Upvan Lake Cultural Promenade', 'Hiranandani Estate Bistros'],
    highlight: 'Scenic lakeside dining & cultural evenings'
  },
  {
    id: 'vashi-navi-mumbai',
    slug: 'vashi-navi-mumbai',
    name: 'Vashi (Navi Mumbai)',
    tagline: 'Premier Navi Mumbai Business & Dining Hub',
    description: 'Wide palm-lined avenues, international business hotels, and contemporary fine dining terraces welcoming corporate travelers across Navi Mumbai.',
    image: siteImages.locations.vashi,
    companionCount: 9,
    vibe: 'Executive, Spacious & Sleek',
    popularVenues: ['Four Points by Sheraton Vashi', 'The Regenza by Tunga', 'Vashi Palm Beach Promenade'],
    highlight: 'Executive business dining & Navi Mumbai hospitality'
  },
  {
    id: 'lower-parel',
    slug: 'lower-parel',
    name: 'Lower Parel',
    tagline: 'Skyline Rooftops & Haute Couture Prestige',
    description: 'Converted heritage mills, luxury designer galleries, rooftop champagne lounges, and five-star sky-high dining rooms in Mumbai’s premier commercial district.',
    image: siteImages.locations.lowerParel,
    companionCount: 16,
    vibe: 'Ultra-Luxury, High-Fashion & Prestigious',
    popularVenues: ['The St. Regis Mumbai', 'Four Seasons Hotel Mumbai', 'Aer Rooftop Lounge', 'Palladium Designer Gallery'],
    highlight: 'Skyline fine dining, designer galas & executive hosting'
  }
];
