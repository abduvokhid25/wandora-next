// components/steps/ConfirmStep.tsx
import React, { useState } from 'react';
import { Check, ArrowLeft, ShieldCheck } from '../CheckoutIcons';
import styles from '../styles/Checkout.module.scss';
import {
  ContactDetails,
  GuestCounts,
  PaymentMethodId,
  PriceBreakdown,
} from '../../../types/checkout/checkout.types';

interface ConfirmStepProps {
  contactDetails: ContactDetails;
  guestCounts: GuestCounts;
  dateRangeLabel: string;
  selectedMethod: PaymentMethodId;
  priceBreakdown: PriceBreakdown;
  onEditDetails: () => void;
  onEditPayment: () => void;
  onBack: () => void;
  onConfirm: () => void;
  isSubmitting?: boolean;
  errorMessage?: string;
}

const METHOD_LABEL_MAP: Record<PaymentMethodId, string> = {
  card: 'Credit / Debit Card',
  payme: 'Payme',
  click: 'Click',
};

export default function ConfirmStep({
  contactDetails,
  guestCounts,
  dateRangeLabel,
  selectedMethod,
  priceBreakdown,
  onEditDetails,
  onEditPayment,
  onBack,
  onConfirm,
  isSubmitting = false,
  errorMessage,
}: ConfirmStepProps) {
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const totalGuests = guestCounts.adults + guestCounts.children;

  return (
    <div className={styles.stepCard}>
      <h2 className={styles.stepTitle}>Review &amp; confirm</h2>
      <p className={styles.stepSubtitle}>
        Double-check your details before completing the booking.
      </p>

      <div className={styles.reviewBlock}>
        <div className={styles.reviewBlockTitle}>
          Trip details
          <button className={styles.editLink} onClick={onEditDetails}>
            Edit
          </button>
        </div>
        <div className={styles.reviewDetailRow}>
          <span>Dates</span>
          <span>{dateRangeLabel}</span>
        </div>
        <div className={styles.reviewDetailRow}>
          <span>Traveller</span>
          <span>{contactDetails.fullName}</span>
        </div>
        <div className={styles.reviewDetailRow}>
          <span>Email</span>
          <span>{contactDetails.email}</span>
        </div>
        <div className={styles.reviewDetailRow}>
          <span>Phone</span>
          <span>{contactDetails.phone}</span>
        </div>
        <div className={styles.reviewDetailRow}>
          <span>Guests</span>
          <span>
            {totalGuests} ({guestCounts.adults} adults
            {guestCounts.children > 0 ? `, ${guestCounts.children} children` : ''})
          </span>
        </div>
      </div>

      <div className={styles.reviewBlock}>
        <div className={styles.reviewBlockTitle}>
          Payment method
          <button className={styles.editLink} onClick={onEditPayment}>
            Edit
          </button>
        </div>
        <div className={styles.reviewDetailRow}>
          <span>Method</span>
          <span>{METHOD_LABEL_MAP[selectedMethod]}</span>
        </div>
        <div className={styles.reviewDetailRow}>
          <span>Total amount</span>
          <span>${priceBreakdown.total}</span>
        </div>
      </div>

      <div
        className={styles.termsRow}
        onClick={() => setAgreedToTerms((prev) => !prev)}
      >
        <span className={`${styles.checkbox} ${agreedToTerms ? styles.checked : ''}`}>
          {agreedToTerms && <Check size={12} />}
        </span>
        <span>
          I agree to the <a href="/terms">Terms of Service</a> and{' '}
          <a href="/cancellation-policy">Cancellation Policy</a>.
        </span>
      </div>

      <div className={styles.secureNote} style={{ marginBottom: 4 }}>
        <ShieldCheck size={13} />
        Your booking is protected by Ventura&apos;s buyer guarantee.
      </div>

      {errorMessage && <div className={styles.fieldError}>{errorMessage}</div>}

      <div className={styles.stepFooter}>
        <button className={styles.btnSecondary} onClick={onBack}>
          <ArrowLeft size={16} />
          Back
        </button>
        <button
          className={styles.btnPrimary}
          onClick={onConfirm}
          disabled={!agreedToTerms || isSubmitting}
        >
          {isSubmitting ? 'Processing…' : `Confirm & Pay $${priceBreakdown.total}`}
        </button>
      </div>
    </div>
  );
}
