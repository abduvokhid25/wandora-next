// components/CheckoutPage.tsx
'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useQuery, useReactiveVar } from '@apollo/client';
import { useRouter } from 'next/router';
import { userVar } from '../../../apollo/store';
import { GET_TOUR } from '../../../apollo/user/query';
import { getJwtToken, updateUserInfo } from '../../auth';
import { REACT_APP_API_URL } from '../../config';
import { Tour } from '../../types/tour/tour';
import { ChevronLeft } from './CheckoutIcons';
import styles from './styles/Checkout.module.scss';
import StepIndicator from './StepIndicator';
import OrderSummary from './OrderSummary';
import DetailsStep from './steps/DetailsStep';
import PaymentStep from './steps/PaymentStep';
import SuccessState from './SuccessState';
import { formatDateRange, parseDateInput } from './DateUtils';
import {
  BookingConfirmation,
  BookingSummaryTour,
  CheckoutStep,
  ContactDetails,
  GuestCounts,
  PriceBreakdown,
} from '../../types/checkout/checkout.types';


function calculatePriceBreakdown(
  pricePerPerson: number,
  guestCount: number
): PriceBreakdown {
  const subtotal = pricePerPerson * guestCount;
  const serviceFee = Math.round(subtotal * 0.05);
  const taxes = Math.round(subtotal * 0.03);
  const total = subtotal + serviceFee + taxes;

  return {
    pricePerPerson,
    guestCount,
    subtotal,
    serviceFee,
    taxes,
    total,
    currency: 'USD',
  };
}

const mapTourToBookingSummary = (tour: Tour): BookingSummaryTour => {
  const firstImage = tour.tourImages?.[0];

  return {
    id: tour._id,
    title: tour.tourTitle,
    location: String(tour.tourDestination || '').replace(/_/g, ' '),
    imageUrl: firstImage ? `${REACT_APP_API_URL}/${firstImage}` : '/img/hero/hero1.jpg',
    rating: Number(tour.tourRating || tour.tourRank || 0),
    reviewCount: tour.tourComments || 0,
    durationDays: Math.max(1, Number(tour.tourDuration || 1)),
    pricePerPerson: tour.tourPrice || 0,
  };
};

const INITIAL_CONTACT: ContactDetails = {
  fullName: '',
  email: '',
  phone: '',
  specialRequests: '',
};


const INITIAL_GUESTS: GuestCounts = {
  adults: 2,
  children: 0,
};

interface CheckoutPageProps {
  // In real usage, the tour would be fetched by id (e.g. from route params)
  // and passed down, along with a mutation/service call for actually
  // creating the booking. This component only handles UI state.
  tourId?: string;
}

export default function CheckoutPage({ tourId }: CheckoutPageProps) {
  const router = useRouter();
  const user = useReactiveVar(userVar);
  const [step, setStep] = useState<CheckoutStep>('details');
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  const [contactDetails, setContactDetails] = useState<ContactDetails>(INITIAL_CONTACT);
  const [guestCounts, setGuestCounts] = useState<GuestCounts>(INITIAL_GUESTS);
  const [startDate, setStartDate] = useState('');

  const checkoutTourId =
    tourId || (router.query.tourId as string | undefined) || (router.query.id as string | undefined);
  const { data, loading: tourLoading, error: tourError } = useQuery(GET_TOUR, {
    fetchPolicy: 'network-only',
    variables: { input: checkoutTourId },
    skip: !checkoutTourId,
  });
  const tourData = data?.getTour as Tour | undefined;
  const tour = tourData ? mapTourToBookingSummary(tourData) : null;
  const totalGuests = guestCounts.adults + guestCounts.children;

  const priceBreakdown = useMemo(
    () =>
      calculatePriceBreakdown(tour?.pricePerPerson || 0, totalGuests),
    [tour?.pricePerPerson, totalGuests]
  );

  const dateRangeLabel = useMemo(() => {
    if (!tour) return 'Select a date';
    const parsed = parseDateInput(startDate);
    return parsed ? formatDateRange(parsed, tour.durationDays) : 'Select a date';
  }, [startDate, tour]);

  useEffect(() => {
    const jwt = getJwtToken();
    if (jwt) updateUserInfo(jwt);
  }, []);

  useEffect(() => {
    if (!router.isReady) return;
    const dateParam = router.query.date as string | undefined;
    const guestsParam = Number(router.query.guests);
    if (dateParam && /^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
      setStartDate(dateParam);
    }
    if (guestsParam >= 1) {
      setGuestCounts({ adults: guestsParam, children: 0 });
    }
  }, [router.isReady, router.query.date, router.query.guests]);

  const handlePaymentSuccess = (bookingId: string) => {
    setConfirmation({
      bookingId,
      confirmedAt: new Date().toISOString(),
      contactEmail: contactDetails.email,
    });
  };

  if (confirmation) {
    return (
      <div className={styles.page}>
        <div className={styles.layout} style={{ gridTemplateColumns: '1fr' }}>
          <div className={styles.formColumn} style={{ maxWidth: 560, margin: '0 auto' }}>
            <SuccessState
              confirmation={confirmation}
              onGoHome={() => router.push('/')}
              onDownloadReceipt={() => window.print()}
            />
          </div>
        </div>
      </div>
    );
  }

  if (!checkoutTourId || tourError) {
    return (
      <div className={styles.page}>
        <div className={styles.emptyState}>
          <h2>Tour could not be loaded</h2>
          <p>Please return to the tours page and choose your trip again.</p>
          <button className={styles.btnPrimary} onClick={() => router.push('/tours')}>
            Back to tours
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <button className={styles.backLink} onClick={() => router.push(`/tours/detail?id=${checkoutTourId}`)}>
        <ChevronLeft size={16} />
        Back to tour
      </button>

      <StepIndicator currentStep={step} />

      <div className={styles.layout}>
        <div className={styles.formColumn}>
          {step === 'details' && (
            <DetailsStep
              contactDetails={contactDetails}
              onContactChange={setContactDetails}
              guestCounts={guestCounts}
              onGuestCountsChange={setGuestCounts}
              startDate={startDate}
              onStartDateChange={setStartDate}
              durationDays={tour?.durationDays || 1}
              onContinue={() => setStep('payment')}
            />
          )}

          {step === 'payment' && checkoutTourId && (
            <PaymentStep
              tourId={checkoutTourId}
              travelDate={startDate}
              totalGuests={totalGuests}
              priceBreakdown={priceBreakdown}
              onBack={() => setStep('details')}
              onSuccess={handlePaymentSuccess}
            />
          )}
        </div>

        <div className={styles.summaryColumn}>
          {tourLoading || !tour ? (
            <div className={styles.summaryCard}>
              <h3 className={styles.summaryCardTitle}>Loading tour...</h3>
              <div className={styles.summarySkeleton} />
              <div className={styles.summarySkeleton} />
              <div className={styles.summarySkeletonSmall} />
            </div>
          ) : (
            <OrderSummary
              tour={tour}
              dateRangeLabel={dateRangeLabel}
              guestCount={totalGuests}
              priceBreakdown={priceBreakdown}
            />
          )}
        </div>
      </div>
    </div>
  );
}
