// components/OrderSummary.tsx
import React from 'react';
import { Calendar, Star, MapPin, Users, CheckCircle2 } from './CheckoutIcons';
import styles from './styles/Checkout.module.scss';
import { BookingSummaryTour, PriceBreakdown } from '../../types/checkout/checkout.types';

interface OrderSummaryProps {
  tour: BookingSummaryTour;
  dateRangeLabel: string;
  guestCount: number;
  priceBreakdown: PriceBreakdown;
}

export default function OrderSummary({
  tour,
  dateRangeLabel,
  guestCount,
  priceBreakdown,
}: OrderSummaryProps) {
  return (
    <div className={styles.summaryCard}>
      <h3 className={styles.summaryCardTitle}>Order Summary</h3>

      <div className={styles.summaryTourRow}>
        <img src={tour.imageUrl} alt={tour.title} className={styles.summaryTourImage} />
        <div className={styles.summaryTourInfo}>
          <p className={styles.summaryTourTitle}>{tour.title}</p>
          <div className={styles.summaryTourLocation}>
            <MapPin size={12} />
            {tour.location}
          </div>
          <div className={styles.summaryTourRating}>
            <Star size={12} className={styles.star} />
            {tour.rating} ({tour.reviewCount})
          </div>
        </div>
      </div>

      <div className={styles.summaryDivider} />

      <div className={styles.summaryDetailRow}>
        <Calendar size={14} />
        {dateRangeLabel}
      </div>
      <div className={styles.summaryDetailRow}>
        <Users size={14} />
        {guestCount} {guestCount === 1 ? 'Guest' : 'Guests'}
      </div>

      <div className={styles.summaryDivider} />

      <div className={styles.priceRow}>
        <span>
          ${priceBreakdown.pricePerPerson} × {priceBreakdown.guestCount}{' '}
          {priceBreakdown.guestCount === 1 ? 'guest' : 'guests'}
        </span>
        <span>${priceBreakdown.subtotal}</span>
      </div>
      <div className={styles.priceRow}>
        <span>Service fee</span>
        <span>${priceBreakdown.serviceFee}</span>
      </div>
      <div className={styles.priceRow}>
        <span>Taxes</span>
        <span>${priceBreakdown.taxes}</span>
      </div>

      <div className={styles.priceRowTotal}>
        <span>Total</span>
        <span>${priceBreakdown.total}</span>
      </div>

      <div className={styles.cancellationNote}>
        <CheckCircle2 size={14} />
        Free cancellation up to 7 days
      </div>
    </div>
  );
}
