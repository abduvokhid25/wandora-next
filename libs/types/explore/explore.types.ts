// types/explore.types.ts

// =============================================
// HERO SECTION (top of /explore)
// =============================================
export interface ExploreHeroStat {
  icon: 'countries' | 'destinations' | 'rating' | 'experiences';
  value: string; // e.g. "120+", "4.8"
  label: string; // e.g. "Countries"
}

// =============================================
// TOP PLACES TO VISIT (individual destination spotlights)
// =============================================
export interface TopPlace {
  id: string;
  name: string; // e.g. "Bali, Indonesia"
  imageUrl: string;
  rating: number;
  priceFrom: number;
  isSaved?: boolean;
  // Where clicking this card should go — a specific tour, not a country page
  tourId: string;
}

// =============================================
// POPULAR COUNTRIES (compact row version, used inside /explore)
// =============================================
export interface DestinationCountry {
  id: string;
  slug: string; // used in URL, e.g. "turkey" -> /explore/turkey
  name: string;
  imageUrl: string;
  cityCount: number;
  tourCount: number;
  continent: string; // for filtering, e.g. "Asia", "Europe"
  bestSeason?: string; // e.g. "Apr – Oct"
  priceFrom?: number; // shown in the compact row card, e.g. "From $549"
}

export interface ContinentFilterOption {
  value: string;
  label: string;
}

export interface SeasonFilterOption {
  value: string;
  label: string;
}

// =============================================
// TRAVEL STYLES (Adventure, Beach, Cultural, etc.)
// =============================================
export interface TravelStyle {
  id: string;
  name: string; // e.g. "Adventure"
  imageUrl: string;
  tourCount: number;
  slug: string; // used to filter tours, e.g. /tours?style=adventure
}

// =============================================
// RECOMMENDED TOURS FOR YOU
// =============================================
export interface RecommendedTour {
  id: string;
  title: string;
  imageUrl: string;
  location: string; // e.g. "Greece"
  durationDays: number;
  rating: number;
  reviewCount: number;
  priceFrom: number;
  badge?: 'Best Seller' | 'Trending' | 'Limited Spots';
  isSaved?: boolean;
}

// =============================================
// UPCOMING EVENTS & FESTIVALS
// =============================================
export interface UpcomingEvent {
  id: string;
  day: string; // e.g. "12"
  month: string; // e.g. "JUN"
  title: string; // e.g. "Lavender Festival"
  location: string; // e.g. "Provence, France"
  dateRangeLabel: string; // e.g. "Jun 12 - Jun 28, 2026"
  imageUrl: string;
}

// =============================================
// SHARED — trust footer (bottom strip on /explore list)
// =============================================
export interface TrustFeature {
  icon: 'priceGuarantee' | 'support' | 'trusted' | 'secure';
  title: string;
  subtitle: string;
}
