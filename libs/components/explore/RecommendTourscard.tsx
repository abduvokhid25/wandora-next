// components/RecommendedTourCard.tsx
import React from 'react';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import styles from '../../../scss/pc/explore/ExploreList.module.scss';
import { RecommendedTour } from '../../types/explore/explore.types';

interface RecommendedTourCardProps {
  tour: RecommendedTour;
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

export default function RecommendedTourCard({ tour, onToggleSave }: RecommendedTourCardProps) {
  return (
    <div className={styles.recommendedCard}>
      <div className={styles.recommendedImageWrap}>
        <img src={tour.imageUrl} alt={tour.title} />
        {tour.badge && <span className={styles.recommendedBadge}>{tour.badge}</span>}
        <button
          className={`${styles.recommendedFavoriteBtn} ${tour.isSaved ? styles.saved : ''}`}
          onClick={(e) => {
            e.preventDefault();
            onToggleSave?.(tour.id);
          }}
          aria-label={tour.isSaved ? 'Remove from saved' : 'Save tour'}
        >
          <Heart size={13} fill={tour.isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className={styles.recommendedBody}>
        <div className={styles.recommendedRating}>
          <Star size={13} className={styles.star} fill="currentColor" />
          <span>{tour.rating}</span>
          <span className={styles.count}>({tour.reviewCount})</span>
        </div>
        <p className={styles.recommendedTitle}>{tour.title}</p>
        <div className={styles.recommendedMetaRow}>
          {tour.location} · {tour.durationDays} Days
        </div>
        <div className={styles.recommendedFooterRow}>
          <span className={styles.recommendedPrice}>
            ${tour.priceFrom} <span>/person</span>
          </span>
          <a
            href={`/tours/detail?id=${tour.id}`}
            className={styles.recommendedViewDealBtn}
            onClick={(e) => e.stopPropagation()}
          >
            View Deal
          </a>
        </div>
      </div>
    </div>
  );
}
