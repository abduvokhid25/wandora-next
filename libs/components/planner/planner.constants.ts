import { TourType } from '../../enums/tour.enum';

export enum PlannerTravelInterest {
  HISTORY = 'HISTORY',
  FOOD = 'FOOD',
  NATURE = 'NATURE',
  CULTURE = 'CULTURE',
  ADVENTURE = 'ADVENTURE',
  RELAXATION = 'RELAXATION',
  SHOPPING = 'SHOPPING',
  NIGHTLIFE = 'NIGHTLIFE',
}

export interface PlannerOption<TValue> {
  label: string;
  value: TValue;
}

export const FIND_TRAVELER_OPTIONS: PlannerOption<number>[] = [
  { label: '1 Adult', value: 1 },
  { label: '2 Adults', value: 2 },
  { label: '3 Adults', value: 3 },
  { label: '4+ Adults', value: 4 },
  { label: 'Family with kids', value: 4 },
];

export const FIND_INTEREST_OPTIONS: PlannerOption<PlannerTravelInterest[]>[] = [
  { label: 'Culture, Food, Nature', value: [PlannerTravelInterest.CULTURE, PlannerTravelInterest.FOOD, PlannerTravelInterest.NATURE] },
  { label: 'History & Art', value: [PlannerTravelInterest.HISTORY, PlannerTravelInterest.CULTURE] },
  { label: 'Beach & Relaxation', value: [PlannerTravelInterest.RELAXATION, PlannerTravelInterest.NATURE] },
  { label: 'Adventure & Sports', value: [PlannerTravelInterest.ADVENTURE, PlannerTravelInterest.NATURE] },
  { label: 'Shopping', value: [PlannerTravelInterest.SHOPPING] },
  { label: 'Nightlife', value: [PlannerTravelInterest.NIGHTLIFE] },
];

export const BUILD_INTEREST_OPTIONS: PlannerOption<PlannerTravelInterest[]>[] = [
  { label: 'History & Culture', value: [PlannerTravelInterest.HISTORY, PlannerTravelInterest.CULTURE] },
  { label: 'Food & Dining', value: [PlannerTravelInterest.FOOD] },
  { label: 'Nature', value: [PlannerTravelInterest.NATURE] },
  { label: 'Local Experiences', value: [PlannerTravelInterest.CULTURE] },
  { label: 'Shopping', value: [PlannerTravelInterest.SHOPPING] },
  { label: 'Adventure', value: [PlannerTravelInterest.ADVENTURE] },
];

export const normalizeFindTravelerCount = (label: string): number => {
  return FIND_TRAVELER_OPTIONS.find((option) => option.label === label)?.value ?? 2;
};

export const normalizeFindInterests = (label: string): PlannerTravelInterest[] => {
  return FIND_INTEREST_OPTIONS.find((option) => option.label === label)?.value ?? [PlannerTravelInterest.CULTURE, PlannerTravelInterest.FOOD, PlannerTravelInterest.NATURE];
};

export const normalizeBuildInterests = (labels: string[]): PlannerTravelInterest[] => {
  const values = labels.flatMap(
    (label) => BUILD_INTEREST_OPTIONS.find((option) => option.label === label)?.value ?? [],
  );

  return Array.from(new Set(values));
};

const CHIP_INTEREST_MAP: Record<string, PlannerTravelInterest> = {
  Culture:   PlannerTravelInterest.CULTURE,
  Food:      PlannerTravelInterest.FOOD,
  Nature:    PlannerTravelInterest.NATURE,
  History:   PlannerTravelInterest.HISTORY,
  Adventure: PlannerTravelInterest.ADVENTURE,
  Beach:     PlannerTravelInterest.RELAXATION,
  Shopping:  PlannerTravelInterest.SHOPPING,
  Nightlife: PlannerTravelInterest.NIGHTLIFE,
};

const TOUR_TYPE_INTEREST_MAP: Record<string, PlannerTravelInterest[]> = {
  [TourType.ADVENTURE]: [PlannerTravelInterest.ADVENTURE, PlannerTravelInterest.NATURE],
  [TourType.CULTURAL]:  [PlannerTravelInterest.CULTURE,   PlannerTravelInterest.HISTORY],
  [TourType.BEACH]:     [PlannerTravelInterest.RELAXATION, PlannerTravelInterest.NATURE],
  [TourType.HIKING]:    [PlannerTravelInterest.NATURE,    PlannerTravelInterest.ADVENTURE],
  [TourType.CITY]:      [PlannerTravelInterest.CULTURE,   PlannerTravelInterest.NIGHTLIFE],
};

export const normalizeTravelStyle = (style: string): PlannerTravelInterest[] =>
  TOUR_TYPE_INTEREST_MAP[style] ?? [];

export const normalizeChipInterests = (chips: string[]): PlannerTravelInterest[] => {
  return Array.from(
    new Set(chips.map((c) => CHIP_INTEREST_MAP[c]).filter(Boolean) as PlannerTravelInterest[]),
  );
};

const DESTINATION_IMAGE_MAP: { keywords: string[]; image: string }[] = [
  { keywords: ['istanbul', 'turkey'], image: '/img/destinations/istanbul.jpg' },
  { keywords: ['paris', 'france'], image: '/img/destinations/paris.jpg' },
  { keywords: ['dubai', 'uae', 'emirates'], image: '/img/destinations/dubai.jpg' },
  { keywords: ['tokyo', 'japan', 'kyoto', 'osaka', 'nagano', 'sakura'], image: '/img/destinations/tokyo.jpg' },
  { keywords: ['barcelona', 'spain'], image: '/img/destinations/barcelona.jpg' },
  { keywords: ['maldives', 'maldiv'], image: '/img/destinations/maldiv2.jpg' },
  { keywords: ['bali', 'indonesia'], image: '/img/hero/herobali.png' },
  { keywords: ['venice', 'italy', 'rome', 'milan'], image: '/img/hero/venice_festival.jpg' },
  { keywords: ['rio', 'brazil'], image: '/img/hero/rio_festival.jpg' },
  { keywords: ['switzerland', 'alps', 'swiss', 'saint antonien'], image: '/img/hero/hero-3.jpg' },
  { keywords: ['morocco', 'marrakech', 'sahara'], image: '/img/hero/hero-4.jpg' },
  { keywords: ['yosemite', 'california', 'sierra nevada'], image: '/img/hero/hero-5.jpg' },
  { keywords: ['greece', 'santorini', 'athens'], image: '/img/hero/hero-6.jpg' },
  { keywords: ['seoul', 'korea', 'busan'], image: '/img/banner/cities/SEOUL.webp' },
  { keywords: ['jeju'], image: '/img/banner/cities/JEJU.webp' },
];

export const getDestinationImage = (name: string, country?: string): string | null => {
  const text = `${name} ${country ?? ''}`.toLowerCase();
  for (const entry of DESTINATION_IMAGE_MAP) {
    if (entry.keywords.some((kw) => text.includes(kw))) {
      return entry.image;
    }
  }
  return null;
};
