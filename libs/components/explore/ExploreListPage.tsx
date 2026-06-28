
import React, { useMemo, useState } from 'react';
import { useMutation, useQuery, useReactiveVar } from '@apollo/client';
import { useRouter } from 'next/router';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import PhotoCameraOutlinedIcon from '@mui/icons-material/PhotoCameraOutlined';
import KeyboardArrowRightRoundedIcon from '@mui/icons-material/KeyboardArrowRightRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import styles from '../../../scss/pc/explore/ExploreList.module.scss';
import TopPlaceCard from './TopPlaceCard';
import CountryCompactCard from './CountryCompactCard';
import TravelStyleCard from './TravelStyleCard';
import RecommendedTourCard from './RecommendTourscard';
import EventCard from './EventCard';
import {
  DestinationCountry,
  ExploreHeroStat,
  RecommendedTour,
  TopPlace,
  TravelStyle,
  UpcomingEvent,
} from '../../types/explore/explore.types';
import { Tour } from '../../types/tour/tour';
import { TourType } from '../../enums/tour.enum';
import { Direction } from '../../enums/common.enum';
import { GET_TOURS } from '../../../apollo/user/query';
import { LIKE_TARGET_TOUR } from '../../../apollo/user/mutation';
import { userVar } from '../../../apollo/store';
import { REACT_APP_API_URL } from '../../config';
import { sweetMixinErrorAlert, sweetTopSmallSuccessAlert } from '../../sweetAlert';

// -------------------------------------------------------------------------
// MOCK DATA — TODO: replace once backend is connected.
// See EXPLORE_BACKEND_INTEGRATION_PROMPT.md for what replaces each section:
// - heroStats -> aggregated platform-wide stats query
// - mockTopPlaces -> a "featured/trending destinations" query
// - mockCountries -> a "popular countries" query (same shape as Country Detail uses)
// - mockTravelStyles -> a "tour categories" query
// - mockRecommendedTours -> a personalized recommendation query (per logged-in user)
// - mockEvents -> an "upcoming events" query
// -------------------------------------------------------------------------

const heroStats: ExploreHeroStat[] = [
  { icon: 'countries', value: '120+', label: 'Countries' },
  { icon: 'destinations', value: '2,500+', label: 'Destinations' },
  { icon: 'rating', value: '4.8', label: 'Average Rating' },
  { icon: 'experiences', value: '10K+', label: 'Experiences' },
];

const withSize = (Icon: React.ElementType) => {
  const SizedIcon = ({ size = 16, className }: { size?: number; className?: string }) => (
    <Icon className={className} sx={{ fontSize: size }} />
  );
  return SizedIcon;
};

const Search = withSize(SearchRoundedIcon);
const Globe2 = withSize(PublicRoundedIcon);
const MapPin = withSize(LocationOnOutlinedIcon);
const Star = withSize(StarRoundedIcon);
const Camera = withSize(PhotoCameraOutlinedIcon);
const ChevronRight = withSize(KeyboardArrowRightRoundedIcon);
const Send = withSize(SendRoundedIcon);

const HERO_STAT_ICON_MAP: Record<ExploreHeroStat['icon'], React.ElementType> = {
  countries: Globe2,
  destinations: MapPin,
  rating: Star,
  experiences: Camera,
};

const mockCountries: DestinationCountry[] = [
  {
    id: 'france',
    slug: 'france',
    name: 'France',
    imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=300',
    cityCount: 12,
    tourCount: 125,
    continent: 'Europe',
    priceFrom: 599,
  },
  {
    id: 'japan',
    slug: 'japan',
    name: 'Japan',
    imageUrl: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&w=300',
    cityCount: 8,
    tourCount: 98,
    continent: 'Asia',
    priceFrom: 699,
  },
  {
    id: 'italy',
    slug: 'italy',
    name: 'Italy',
    imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=300',
    cityCount: 15,
    tourCount: 112,
    continent: 'Europe',
    priceFrom: 649,
  },
  {
    id: 'turkey',
    slug: 'turkey',
    name: 'Turkey',
    imageUrl: 'https://images.unsplash.com/photo-1604113784303-aba0e4ec4e9d?q=80&w=300',
    cityCount: 12,
    tourCount: 86,
    continent: 'Asia',
    priceFrom: 549,
  },
  {
    id: 'thailand',
    slug: 'thailand',
    name: 'Thailand',
    imageUrl: 'https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=300',
    cityCount: 9,
    tourCount: 70,
    continent: 'Asia',
    priceFrom: 549,
  },
  {
    id: 'usa',
    slug: 'usa',
    name: 'USA',
    imageUrl: 'https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?q=80&w=300',
    cityCount: 20,
    tourCount: 95,
    continent: 'Americas',
    priceFrom: 799,
  },
];

const mockTravelStyles: TravelStyle[] = [
  {
    id: 'adventure',
    slug: TourType.ADVENTURE,
    name: 'Adventure',
    imageUrl: 'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=400',
    tourCount: 320,
  },
  {
    id: 'beach',
    slug: TourType.BEACH,
    name: 'Beach',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=400',
    tourCount: 285,
  },
  {
    id: 'cultural',
    slug: TourType.CULTURAL,
    name: 'Cultural',
    imageUrl: 'https://images.unsplash.com/photo-1555993539-1732b0258235?q=80&w=400',
    tourCount: 410,
  },
  {
    id: 'city',
    slug: TourType.CITY,
    name: 'City',
    imageUrl: 'https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?q=80&w=400',
    tourCount: 240,
  },
  {
    id: 'hiking',
    slug: TourType.HIKING,
    name: 'Hiking',
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=400',
    tourCount: 300,
  },
];

const mockEvents: UpcomingEvent[] = [
  {
    id: 'lavender-festival',
    day: '12',
    month: 'JUN',
    title: 'Lavender Festival',
    location: 'Provence, France',
    dateRangeLabel: 'Jun 12 – Jun 28, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?q=80&w=200',
  },
  {
    id: 'gion-matsuri',
    day: '20',
    month: 'JUL',
    title: 'Gion Matsuri',
    location: 'Kyoto, Japan',
    dateRangeLabel: 'Jul 20 – Jul 24, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=200',
  },
  {
    id: 'assumption-festival',
    day: '15',
    month: 'AUG',
    title: 'Assumption Festival',
    location: 'Gozo, Malta',
    dateRangeLabel: 'Aug 15 – Aug 16, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=200',
  },
  {
    id: 'oktoberfest',
    day: '05',
    month: 'SEP',
    title: 'Oktoberfest',
    location: 'Munich, Germany',
    dateRangeLabel: 'Sep 5 – Sep 21, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?q=80&w=200',
  },
];

// -------------------------------------------------------------------------

const toursInput = (sort: string, limit: number) => ({
  page: 1,
  limit,
  sort,
  direction: Direction.DESC,
  search: {},
});

const resolveTourImage = (image?: string) => {
  if (!image) return '/img/banner/tours.png';
  if (image.startsWith('http://') || image.startsWith('https://') || image.startsWith('/')) return image;
  return `${REACT_APP_API_URL}/${image}`;
};

const formatEnum = (value?: string) =>
  (value || '')
    .toLowerCase()
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');

const isTourSaved = (tour: Tour) => Boolean(tour.meLiked?.[0]?.myFavorite);

const mapTourToTopPlace = (tour: Tour): TopPlace => ({
  id: tour._id,
  tourId: tour._id,
  name: `${tour.tourTitle}`,
  imageUrl: resolveTourImage(tour.tourImages?.[0]),
  rating: tour.tourRating || tour.tourRank || 4.8,
  priceFrom: tour.tourPrice || 0,
  isSaved: isTourSaved(tour),
});

const mapTourToRecommended = (tour: Tour): RecommendedTour => ({
  id: tour._id,
  title: tour.tourTitle,
  imageUrl: resolveTourImage(tour.tourImages?.[0]),
  location: formatEnum(tour.tourDestination),
  durationDays: tour.tourDuration || 1,
  rating: tour.tourRating || tour.tourRank || 4.8,
  reviewCount: tour.tourComments || tour.tourViews || 0,
  priceFrom: tour.tourPrice || 0,
  badge: tour.tourLikes > 10 ? 'Trending' : undefined,
  isSaved: isTourSaved(tour),
});

export default function ExploreListPage() {
  const router = useRouter();
  const user = useReactiveVar(userVar);
  const [searchQuery, setSearchQuery] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const topPlacesInput = useMemo(() => toursInput('tourRank', 4), []);
  const recommendedInput = useMemo(() => toursInput('tourLikes', 4), []);

  const { data: topPlacesData, refetch: refetchTopPlaces } = useQuery(GET_TOURS, {
    fetchPolicy: 'cache-and-network',
    variables: { input: topPlacesInput },
  });

  const { data: recommendedToursData, refetch: refetchRecommendedTours } = useQuery(GET_TOURS, {
    fetchPolicy: 'cache-and-network',
    variables: { input: recommendedInput },
  });

  const [likeTargetTour] = useMutation(LIKE_TARGET_TOUR);

  const topPlaces = ((topPlacesData?.getTours?.list || []) as Tour[]).map(mapTourToTopPlace);
  const recommendedTours = ((recommendedToursData?.getTours?.list || []) as Tour[]).map(mapTourToRecommended);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim();
    const input = {
      page: 1,
      limit: 9,
      sort: 'createdAt',
      direction: Direction.DESC,
      search: query ? { text: query } : {},
    };

    void router.push(`/tours?input=${JSON.stringify(input)}`);
  };

  const toggleSavedTour = async (id: string) => {
    try {
      if (!id) return;
      if (!user?._id) {
        await router.push('/login');
        return;
      }

      await likeTargetTour({ variables: { input: id } });
      await Promise.all([
        refetchTopPlaces({ input: topPlacesInput }),
        refetchRecommendedTours({ input: recommendedInput }),
      ]);
      await sweetTopSmallSuccessAlert('success', 800);
    } catch (error: any) {
      sweetMixinErrorAlert(error.message || 'Unable to update saved tours.').then();
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: call real newsletter subscribe mutation
    console.log('subscribe', newsletterEmail);
    setNewsletterEmail('');
  };

  return (
    <div className={styles.page}>
      {/* ============ HERO ============ */}
      <div className={styles.heroWrap}>
        <div
          className={styles.heroBg}
          style={{
            backgroundImage:
              "url('/img/hero/ChatGPT Image Jun 18, 2026, 10_11_04 PM.png')",
          }}
        />

        <div className={styles.heroContent}>
          <span className={styles.heroEyebrow}>Explore Destinations</span>
          <h1 className={styles.heroTitle}>Explore the World</h1>
          <p className={styles.heroSubtitle}>
            Discover amazing places, curated experiences and unforgettable journeys.
          </p>

          <form className={styles.heroSearchRow} onSubmit={handleSearchSubmit}>
            <Search size={16} />
            <input
              className={styles.heroSearchInput}
              type="text"
              placeholder="Where do you want to go?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className={styles.heroSearchBtn}>
              Search
            </button>
          </form>

          <div className={styles.heroStatsRow}>
            {heroStats.map((stat) => {
              const Icon = HERO_STAT_ICON_MAP[stat.icon];
              return (
                <div className={styles.heroStatItem} key={stat.label}>
                  <Icon size={18} className={styles.heroStatIcon} />
                  <div>
                    <div className={styles.heroStatValue}>{stat.value}</div>
                    <div className={styles.heroStatLabel}>{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className={styles.container}>
        {/* ============ TOP PLACES TO VISIT ============ */}
        <section className={styles.section}>
          <div className={styles.sectionHeaderRow}>
            <h2 className={styles.sectionTitle}>Top Places to Visit</h2>
            <a href="/tours" className={styles.sectionLink}>
              View all destinations
              <ChevronRight size={13} />
            </a>
          </div>

          <div className={styles.topPlacesGrid}>
            {topPlaces.map((place) => (
              <TopPlaceCard
                place={place}
                onToggleSave={toggleSavedTour}
                key={place.id}
              />
            ))}
          </div>
        </section>

        {/* ============ POPULAR COUNTRIES ============ */}
        <section className={styles.section}>
          <div className={styles.sectionHeaderRow}>
            <h2 className={styles.sectionTitle}>Popular Countries</h2>
            <a href="/tours" className={styles.sectionLink}>
              View all countries
              <ChevronRight size={13} />
            </a>
          </div>

          <div className={styles.countryRow}>
            {mockCountries.map((country) => (
              <CountryCompactCard country={country} key={country.id} />
            ))}
          </div>
        </section>

        {/* ============ TRAVEL STYLES ============ */}
        <section className={styles.section}>
          <div className={styles.sectionHeaderRow}>
            <h2 className={styles.sectionTitle}>Travel Styles</h2>
            <a href="/tours" className={styles.sectionLink}>
              View all styles
              <ChevronRight size={13} />
            </a>
          </div>

          <div className={styles.styleGrid}>
            {mockTravelStyles.map((style) => (
              <TravelStyleCard style={style} key={style.id} />
            ))}
          </div>
        </section>

        {/* ============ RECOMMENDED TOURS FOR YOU ============ */}
        <section className={styles.section}>
          <div className={styles.sectionHeaderRow}>
            <h2 className={styles.sectionTitle}>Recommended Tours for You</h2>
            <a href="/tours" className={styles.sectionLink}>
              View all tours
              <ChevronRight size={13} />
            </a>
          </div>

          <div className={styles.recommendedGrid}>
            {recommendedTours.map((tour) => (
              <RecommendedTourCard
                tour={tour}
                onToggleSave={toggleSavedTour}
                key={tour.id}
              />
            ))}
          </div>
        </section>

        {/* ============ UPCOMING EVENTS & FESTIVALS ============ */}
        <section className={styles.section} style={{ borderBottom: 'none' }}>
          <div className={styles.sectionHeaderRow}>
            <h2 className={styles.sectionTitle}>Upcoming Events &amp; Festivals</h2>
            <a href="/events" className={styles.sectionLink}>
              View all events
              <ChevronRight size={13} />
            </a>
          </div>

          <div className={styles.eventGrid}>
            {mockEvents.map((event) => (
              <EventCard event={event} key={event.id} />
            ))}
          </div>
        </section>

        {/* ============ NEWSLETTER ============ */}
        <div className={styles.newsletterStrip}>
          <div className={styles.newsletterTextWrap}>
            <div className={styles.newsletterIconWrap}>
              <Send size={18} />
            </div>
            <h3 className={styles.newsletterTitle}>
              Get travel inspiration delivered to your inbox
            </h3>
            <p className={styles.newsletterSubtitle}>
              Tips, guides, offers and more. Unsubscribe anytime.
            </p>
          </div>

          <form className={styles.newsletterFormRow} onSubmit={handleNewsletterSubmit}>
            <input
              className={styles.newsletterInput}
              type="email"
              placeholder="Enter your email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              required
            />
            <button type="submit" className={styles.newsletterSubmitBtn}>
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
