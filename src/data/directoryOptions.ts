export interface LocationOption {
  id: string;
  slug: string;
  name: string;
  companionCount: number;
}

export interface CategoryOption {
  id: string;
  slug: string;
  name: string;
}

export const LOCATION_OPTIONS: LocationOption[] = [
  { id: 'andheri', slug: 'andheri', name: 'Andheri', companionCount: 14 },
  { id: 'bandra', slug: 'bandra', name: 'Bandra', companionCount: 18 },
  { id: 'juhu', slug: 'juhu', name: 'Juhu', companionCount: 12 },
  { id: 'powai', slug: 'powai', name: 'Powai', companionCount: 11 },
  { id: 'goregaon', slug: 'goregaon', name: 'Goregaon', companionCount: 9 },
  { id: 'malad', slug: 'malad', name: 'Malad', companionCount: 8 },
  { id: 'borivali', slug: 'borivali', name: 'Borivali', companionCount: 7 },
  { id: 'thane', slug: 'thane', name: 'Thane', companionCount: 10 },
  { id: 'vashi-navi-mumbai', slug: 'vashi-navi-mumbai', name: 'Vashi (Navi Mumbai)', companionCount: 9 },
  { id: 'lower-parel', slug: 'lower-parel', name: 'Lower Parel', companionCount: 16 },
];

export const CATEGORY_OPTIONS: CategoryOption[] = [
  { id: 'independent-companions', slug: 'independent-companions', name: 'Independent Companions' },
  { id: 'social-companions', slug: 'social-companions', name: 'Social Companions' },
  { id: 'travel-companions', slug: 'travel-companions', name: 'Travel Companions' },
  { id: 'dinner-companions', slug: 'dinner-companions', name: 'Dinner Companions' },
  { id: 'event-companions', slug: 'event-companions', name: 'Event Companions' },
  { id: 'professional-companions', slug: 'professional-companions', name: 'Professional Companions' },
];
