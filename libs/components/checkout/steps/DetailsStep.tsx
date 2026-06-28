// components/steps/DetailsStep.tsx
import React from 'react';
import { User, Mail, Phone, Calendar, Minus, Plus, ArrowRight } from '../CheckoutIcons';
import styles from '../styles/Checkout.module.scss';
import { ContactDetails, GuestCounts } from '../../../types/checkout/checkout.types';
import { formatDateRange, parseDateInput, todayInputValue } from '../DateUtils';

interface DetailsStepProps {
  contactDetails: ContactDetails;
  onContactChange: (details: ContactDetails) => void;
  guestCounts: GuestCounts;
  onGuestCountsChange: (counts: GuestCounts) => void;
  startDate: string; // yyyy-mm-dd, controlled by the parent (CheckoutPage)
  onStartDateChange: (value: string) => void;
  durationDays: number; // fixed by the tour itself, not user-editable
  onContinue: () => void;
}

export default function DetailsStep({
  contactDetails,
  onContactChange,
  guestCounts,
  onGuestCountsChange,
  startDate,
  onStartDateChange,
  durationDays,
  onContinue,
}: DetailsStepProps) {
  const updateField = (field: keyof ContactDetails, value: string) => {
    onContactChange({ ...contactDetails, [field]: value });
  };

  const updateGuests = (field: keyof GuestCounts, delta: number) => {
    const next = Math.max(field === 'adults' ? 1 : 0, guestCounts[field] + delta);
    onGuestCountsChange({ ...guestCounts, [field]: next });
  };

  const canContinue =
    startDate.trim() !== '' &&
    contactDetails.fullName.trim() !== '' &&
    contactDetails.email.trim() !== '' &&
    contactDetails.phone.trim() !== '';

  const parsedStart = parseDateInput(startDate);
  const derivedRangeLabel = parsedStart
    ? formatDateRange(parsedStart, durationDays)
    : null;

  return (
    <div className={styles.stepCard}>
      <h2 className={styles.stepTitle}>Trip details</h2>
      <p className={styles.stepSubtitle}>
        Tell us who&apos;s travelling and how to reach you.
      </p>

      {/* Trip start date */}
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel} htmlFor="startDate">
          Start date
        </label>
        <div className={styles.inputWithIcon}>
          <Calendar size={16} />
          <input
            id="startDate"
            className={styles.textInput}
            type="date"
            min={todayInputValue()}
            value={startDate}
            onChange={(e) => onStartDateChange(e.target.value)}
          />
        </div>
        {derivedRangeLabel && (
          <div className={styles.fieldHint}>
            {durationDays}-day trip: {derivedRangeLabel}
          </div>
        )}
      </div>

      {/* Guests */}
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Guests</label>

        <div className={styles.guestCounterRow}>
          <div>
            <div className={styles.guestCounterLabel}>Adults</div>
            <div className={styles.guestCounterSubtitle}>Age 13+</div>
          </div>
          <div className={styles.guestCounterControls}>
            <button
              className={styles.guestCounterBtn}
              onClick={() => updateGuests('adults', -1)}
              disabled={guestCounts.adults <= 1}
              aria-label="Decrease adults"
            >
              <Minus size={14} />
            </button>
            <span className={styles.guestCounterValue}>{guestCounts.adults}</span>
            <button
              className={styles.guestCounterBtn}
              onClick={() => updateGuests('adults', 1)}
              aria-label="Increase adults"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        <div className={styles.guestCounterRow}>
          <div>
            <div className={styles.guestCounterLabel}>Children</div>
            <div className={styles.guestCounterSubtitle}>Age 2–12</div>
          </div>
          <div className={styles.guestCounterControls}>
            <button
              className={styles.guestCounterBtn}
              onClick={() => updateGuests('children', -1)}
              disabled={guestCounts.children <= 0}
              aria-label="Decrease children"
            >
              <Minus size={14} />
            </button>
            <span className={styles.guestCounterValue}>{guestCounts.children}</span>
            <button
              className={styles.guestCounterBtn}
              onClick={() => updateGuests('children', 1)}
              aria-label="Increase children"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Contact info */}
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel} htmlFor="fullName">
          Full name
        </label>
        <div className={styles.inputWithIcon}>
          <User size={16} />
          <input
            id="fullName"
            className={styles.textInput}
            type="text"
            placeholder="As it appears on your ID"
            value={contactDetails.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
          />
        </div>
      </div>

      <div className={styles.fieldRow}>
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel} htmlFor="email">
            Email
          </label>
          <div className={styles.inputWithIcon}>
            <Mail size={16} />
            <input
              id="email"
              className={styles.textInput}
              type="email"
              placeholder="you@example.com"
              value={contactDetails.email}
              onChange={(e) => updateField('email', e.target.value)}
            />
          </div>
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel} htmlFor="phone">
            Phone number
          </label>
          <div className={styles.inputWithIcon}>
            <Phone size={16} />
            <input
              id="phone"
              className={styles.textInput}
              type="tel"
              placeholder="+998 90 123 45 67"
              value={contactDetails.phone}
              onChange={(e) => updateField('phone', e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel} htmlFor="specialRequests">
          Special requests{' '}
          <span className={styles.fieldLabelOptional}>(optional)</span>
        </label>
        <textarea
          id="specialRequests"
          className={styles.textareaInput}
          placeholder="Dietary restrictions, accessibility needs, etc."
          value={contactDetails.specialRequests}
          onChange={(e) => updateField('specialRequests', e.target.value)}
        />
      </div>

      <div className={styles.stepFooter} style={{ justifyContent: 'flex-end' }}>
        <button
          className={styles.btnPrimary}
          onClick={onContinue}
          disabled={!canContinue}
        >
          Continue to payment
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
