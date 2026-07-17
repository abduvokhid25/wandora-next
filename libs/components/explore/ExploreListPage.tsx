
import React, { useMemo, useState } from 'react';
import { useMutation, useQuery, useReactiveVar } from '@apollo/client';
import { useRouter } from 'next/router';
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
// -------------------------------------------------------------------------

const withSize = (Icon: React.ElementType) => {
  const SizedIcon = ({ size = 16, className }: { size?: number; className?: string }) => (
    <Icon className={className} sx={{ fontSize: size }} />
  );
  return SizedIcon;
};

const ChevronRight = withSize(KeyboardArrowRightRoundedIcon);
const Send = withSize(SendRoundedIcon);

const mockCountries: DestinationCountry[] = [
  {
    id: 'france',
    slug: 'france',
    name: 'France',
    imageUrl: '/img/destinations/paris.jpg',
    cityCount: 12,
    tourCount: 125,
    continent: 'Europe',
    priceFrom: 599,
  },
  {
    id: 'japan',
    slug: 'japan',
    name: 'Japan',
    imageUrl: '/img/hero/japan1.jpg',
    cityCount: 8,
    tourCount: 98,
    continent: 'Asia',
    priceFrom: 699,
  },

  {
    id: 'turkey',
    slug: 'turkey',
    name: 'Turkey',
    imageUrl: '/img/hero/istanbul.jpeg',
    cityCount: 12,
    tourCount: 86,
    continent: 'Asia',
    priceFrom: 549,
  },
  {
    id: 'maldives',
    slug: 'maldives',
    name: 'Maldives',
    imageUrl: '/img/hero/maldive3.jpeg',
    cityCount: 9,
    tourCount: 70,
    continent: 'Asia',
    priceFrom: 549,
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

const topPlaceImageOverride = (tourTitle: string, defaultImage: string): string => {
  const t = tourTitle.toLowerCase();
  if (t.includes('antali')) return '/img/hero/Greece.jpeg';
  return defaultImage;
};

const mapTourToTopPlace = (tour: Tour): TopPlace => {
  const defaultImage = resolveTourImage(tour.tourImages?.[0]);
  return {
    id: tour._id,
    tourId: tour._id,
    name: `${tour.tourTitle}`,
    imageUrl: topPlaceImageOverride(tour.tourTitle || '', defaultImage),
    rating: tour.tourRating || tour.tourRank || 4.8,
    priceFrom: tour.tourPrice || 0,
    isSaved: isTourSaved(tour),
  };
};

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
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const topPlacesInput = useMemo(() => toursInput('tourRank', 4), []);
  const recommendedInput = useMemo(() => toursInput('tourLikes', 4), []);
  const allToursInput = useMemo(
    () => ({ page: 1, limit: 999, sort: 'createdAt', direction: Direction.DESC, search: {} }),
    [],
  );

  const { data: topPlacesData, refetch: refetchTopPlaces } = useQuery(GET_TOURS, {
    fetchPolicy: 'cache-and-network',
    variables: { input: topPlacesInput },
  });

  const { data: recommendedToursData, refetch: refetchRecommendedTours } = useQuery(GET_TOURS, {
    fetchPolicy: 'cache-and-network',
    variables: { input: recommendedInput },
  });

  const { data: allToursCountData } = useQuery(GET_TOURS, {
    fetchPolicy: 'cache-and-network',
    variables: { input: allToursInput },
  });

  const [likeTargetTour] = useMutation(LIKE_TARGET_TOUR);

  const allToursList: Tour[] = allToursCountData?.getTours?.list ?? [];

  const countByDestination = useMemo(() => {
    const map: Partial<Record<string, number>> = {};
    allToursList.forEach((t) => { map[t.tourDestination] = (map[t.tourDestination] ?? 0) + 1; });
    return map;
  }, [allToursList]);

  const countByType = useMemo(() => {
    const map: Partial<Record<string, number>> = {};
    allToursList.forEach((t) => { map[t.tourType] = (map[t.tourType] ?? 0) + 1; });
    return map;
  }, [allToursList]);

  const countriesWithCount = mockCountries.map((c) => ({
    ...c,
    tourCount: countByDestination[c.slug.toUpperCase()] ?? c.tourCount,
  }));

  const stylesWithCount = mockTravelStyles.map((s) => ({
    ...s,
    tourCount: countByType[s.slug] ?? s.tourCount,
  }));

  const topPlaces = ((topPlacesData?.getTours?.list || []) as Tour[]).map(mapTourToTopPlace);
  const recommendedTours = ((recommendedToursData?.getTours?.list || []) as Tour[]).map(mapTourToRecommended);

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
            backgroundImage: "url('/img/hero/Greece.jpeg')",
          }}
        />
        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <h2 className={styles.heroTitle}>Where to next?</h2>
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
            {topPlaces.map((place, i) => (
              <TopPlaceCard
                place={place}
                isHero={i === 0}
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
            {countriesWithCount.map((country) => (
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
            {stylesWithCount.map((style) => (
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
              <Send size={20} />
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
