// components/TopPlaceCard.tsx
import React from 'react';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import styles from '../../../scss/pc/explore/ExploreList.module.scss';
import { TopPlace } from '../../types/explore/explore.types';

interface TopPlaceCardProps {
  place: TopPlace;
  isHero?: boolean;
  onToggleSave?: (id: string) => void;
}

const withSize = (Icon: React.ElementType) => {
  const SizedIcon = ({ size = 16, className }: { size?: number; className?: string; fill?: string }) => (
    <Icon className={className} sx={{ fontSize: size }} />
  );
  return SizedIcon;
};

const Heart = withSize(FavoriteBorderRoundedIcon);
const Star = withSize(StarRoundedIcon);

export default function TopPlaceCard({ place, isHero = false, onToggleSave }: TopPlaceCardProps) {
  return (
    <a href={`/tours/detail?id=${place.tourId}`} className={styles.topPlaceCard}>
      <img src={place.imageUrl} alt={place.name} />
      <div className={styles.topPlaceOverlay} />

      {isHero && (
        <span className={styles.heroCardBadge}>Featured Destination</span>
      )}

      <button
        className={`${styles.topPlaceFavoriteBtn} ${place.isSaved ? styles.saved : ''}`}
        onClick={(e) => {
          e.preventDefault();
          onToggleSave?.(place.id);
        }}
        aria-label={place.isSaved ? 'Remove from saved' : 'Save place'}
      >
        <Heart size={14} fill={place.isSaved ? 'currentColor' : 'none'} />
      </button>

      <div className={styles.topPlaceContent}>
        {isHero ? (
          <h3 className={styles.heroCardTitle}>{place.name}</h3>
        ) : (
          <div className={styles.topPlaceHeaderRow}>
            <span className={styles.topPlaceName}>{place.name}</span>
            <span className={styles.topPlaceRating}>
              <Star size={11} className={styles.star} fill="currentColor" />
              {place.rating}
            </span>
          </div>
        )}
        <div className={styles.topPlacePrice}>From ${place.priceFrom}</div>
      </div>
    </a>
  );
}
