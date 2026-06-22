// components/SuccessState.tsx
import React from 'react';
import { CheckCircle2, Download, Home } from './CheckoutIcons';
import styles from './styles/Checkout.module.scss';
import { BookingConfirmation } from '../../types/checkout/checkout.types';

interface SuccessStateProps {
  confirmation: BookingConfirmation;
  onGoHome: () => void;
  onDownloadReceipt: () => void;
}

export default function SuccessState({
  confirmation,
  onGoHome,
  onDownloadReceipt,
}: SuccessStateProps) {
  return (
    <div className={styles.stepCard}>
      <div className={styles.successWrap}>
        <div className={styles.successIconWrap}>
          <CheckCircle2 size={36} />
        </div>
        <h2 className={styles.successTitle}>Booking confirmed!</h2>
        <p className={styles.successSubtitle}>
          We&apos;ve sent a confirmation to {confirmation.contactEmail}. Get ready
          for an unforgettable trip.
        </p>

        <div className={styles.successBookingId}>Booking ID: {confirmation.bookingId}</div>

        <div className={styles.successActions}>
          <button className={styles.btnSecondary} onClick={onDownloadReceipt}>
            <Download size={16} />
            Download receipt
          </button>
          <button className={styles.btnPrimary} onClick={onGoHome}>
            <Home size={16} />
            Back to home
          </button>
        </div>
      </div>
    </div>
  );
}
