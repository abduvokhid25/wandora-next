import React, { useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery, useReactiveVar } from '@apollo/client';
import { useRouter } from 'next/router';
import { userVar } from '../../../apollo/store';
import { getJwtToken, updateUserInfo } from '../../auth';
import { GET_TOUR } from '../../../apollo/user/query';
import { CREATE_BOOKING } from '../../../apollo/user/mutation';
import { REACT_APP_API_URL } from '../../config';
import { Tour } from '../../types/tour/tour';
import { ChevronLeft } from './CheckoutIcons';
import styles from './styles/Checkout.module.scss';
import StepIndicator from './StepIndicator';
import OrderSummary from './OrderSummary';
import DetailsStep from './steps/DetailsStep';
import PaymentStep from './steps/PaymentStep';
import ConfirmStep from './steps/ConfirmStep';
import SuccessState from './SuccessState';
import CheckoutAuthModal from './CheckoutAuthModal';
import {
  BookingMutationResponse,
  BookingConfirmation,
  BookingSummaryTour,
  CardDetails,
  CheckoutStep,
  ContactDetails,
  GuestCounts,
  PaymentMethodId,
  PaymentMethodOption,
  PriceBreakdown,
} from '../../types/checkout/checkout.types';

const paymentMethods: PaymentMethodOption[] = [
  { id: 'card', label: 'Credit / Debit Card', description: 'Visa, Mastercard, Amex' },
  { id: 'payme', label: 'Payme', description: 'Pay with your Payme wallet' },
  { id: 'click', label: 'Click', description: 'Pay with your Click account' },
];

const getDefaultTravelDate = () => {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date;
};

const formatTravelDate = (date: Date) =>
  date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

const buildPriceBreakdown = (tour: BookingSummaryTour, guestCount: number): PriceBreakdown => {
  const subtotal = tour.pricePerPerson * guestCount;
  return {
    pricePerPerson: tour.pricePerPerson,
    guestCount,
    subtotal,
    serviceFee: 0,
    taxes: 0,
    total: subtotal,
    currency: 'USD',
  };
};

const mapTourToBookingSummary = (tour: Tour, travelDate: Date): BookingSummaryTour => {
  const firstImage = tour.tourImages?.[0];

  return {
    id: tour._id,
    title: tour.tourTitle,
    location: String(tour.tourDestination || '').replace(/_/g, ' '),
    imageUrl: firstImage ? `${REACT_APP_API_URL}/${firstImage}` : '/img/hero/hero1.jpg',
    rating: Number(tour.tourRating || tour.tourRank || 0),
    reviewCount: tour.tourComments || 0,
    dateRange: formatTravelDate(travelDate),
    pricePerPerson: tour.tourPrice || 0,
  };
};

const INITIAL_CONTACT: ContactDetails = {
  fullName: '',
  email: '',
  phone: '',
  specialRequests: '',
};

const INITIAL_CARD: CardDetails = {
  cardNumber: '',
  expiry: '',
  cvc: '',
  nameOnCard: '',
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [travelDate] = useState<Date>(() => getDefaultTravelDate());

  const [contactDetails, setContactDetails] = useState<ContactDetails>(INITIAL_CONTACT);
  const [guestCounts, setGuestCounts] = useState<GuestCounts>(INITIAL_GUESTS);
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodId>('card');
  const [cardDetails, setCardDetails] = useState<CardDetails>(INITIAL_CARD);

  const checkoutTourId = tourId || (router.query.tourId as string | undefined) || (router.query.id as string | undefined);
  const [createBooking] = useMutation(CREATE_BOOKING);
  const { data, loading: tourLoading, error: tourError } = useQuery(GET_TOUR, {
    fetchPolicy: 'network-only',
    variables: { input: checkoutTourId },
    skip: !checkoutTourId,
  });
  const tourData = data?.getTour as Tour | undefined;
  const tour = tourData ? mapTourToBookingSummary(tourData, travelDate) : null;
  const totalGuests = guestCounts.adults + guestCounts.children;

  const priceBreakdown = useMemo(
    () =>
      tour
        ? buildPriceBreakdown(tour, totalGuests)
        : {
            pricePerPerson: 0,
            guestCount: totalGuests,
            subtotal: 0,
            serviceFee: 0,
            taxes: 0,
            total: 0,
            currency: 'USD',
          },
    [tour, totalGuests]
  );

  useEffect(() => {
    const jwt = getJwtToken();
    if (jwt) updateUserInfo(jwt);
  }, []);

  const submitBooking = async () => {
    if (!checkoutTourId) {
      setSubmitError('Tour is missing. Please return to tours and try again.');
      return;
    }

    try {
      setSubmitError('');
      setIsSubmitting(true);
      const result = await createBooking({
        variables: {
          input: {
            tourId: checkoutTourId,
            travelDate: travelDate.toISOString(),
            guestCount: totalGuests,
          },
        },
      });
      const booking = result?.data?.createBooking as BookingMutationResponse | undefined;
      if (!booking?._id) throw new Error('Booking could not be created. Please try again.');

      setConfirmation({
        bookingId: booking._id,
        confirmedAt: booking.createdAt || new Date().toISOString(),
        contactEmail: contactDetails.email,
        totalAmount: booking.totalAmount,
        paymentRedirectUrl: booking.paymentRedirectUrl,
      });

      if ((selectedMethod === 'payme' || selectedMethod === 'click') && booking.paymentRedirectUrl) {
        window.location.href = booking.paymentRedirectUrl;
      }
    } catch (error: any) {
      const graphQLError = error?.graphQLErrors?.[0]?.message;
      setSubmitError(graphQLError || error?.message || 'Booking failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirm = () => {
    const jwt = getJwtToken();
    const isAuthenticated = Boolean(user?._id || jwt);

    if (!isAuthenticated) {
      setAuthModalOpen(true);
      return;
    }

    submitBooking().then();
  };

  const handleAuthSuccess = () => {
    setAuthModalOpen(false);
    submitBooking().then();
  };

  if (confirmation) {
    return (
      <div className={styles.page}>
        <div className={styles.layout} style={{ gridTemplateColumns: '1fr' }}>
          <div className={styles.formColumn} style={{ maxWidth: 560, margin: '0 auto' }}>
            <SuccessState
              confirmation={confirmation}
              onGoHome={() => console.log('navigate home')}
              onDownloadReceipt={() => console.log('download receipt')}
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
      <button className={styles.backLink} onClick={() => router.push(checkoutTourId ? `/tours/detail?id=${checkoutTourId}` : '/tours')}>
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
              onContinue={() => setStep('payment')}
            />
          )}

          {step === 'payment' && (
            <PaymentStep
              paymentMethods={paymentMethods}
              selectedMethod={selectedMethod}
              onSelectMethod={setSelectedMethod}
              cardDetails={cardDetails}
              onCardDetailsChange={setCardDetails}
              onBack={() => setStep('details')}
              onContinue={() => setStep('confirm')}
            />
          )}

          {step === 'confirm' && (
            <ConfirmStep
              contactDetails={contactDetails}
              guestCounts={guestCounts}
              selectedMethod={selectedMethod}
              priceBreakdown={priceBreakdown}
              onEditDetails={() => setStep('details')}
              onEditPayment={() => setStep('payment')}
              onBack={() => setStep('payment')}
              onConfirm={handleConfirm}
              isSubmitting={isSubmitting}
              errorMessage={submitError}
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
              guestCount={totalGuests}
              priceBreakdown={priceBreakdown}
            />
          )}
        </div>
      </div>

      <CheckoutAuthModal
        open={authModalOpen}
        email={contactDetails.email}
        onClose={() => setAuthModalOpen(false)}
        onAuthenticated={handleAuthSuccess}
      />
    </div>
  );
}
