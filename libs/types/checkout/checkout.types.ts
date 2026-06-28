// types/checkout.types.ts

export type CheckoutStep = 'details' | 'payment' | 'confirm';

export interface BookingSummaryTour {
  id: string;
  title: string;
  location: string;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  durationDays: number; // e.g. 5 — comes from the Tour itself, fixed length
  pricePerPerson: number;
}

// The traveller only picks a start date — the end date is derived from
// the tour's fixed duration (durationDays), so there's no separate
// "end date" input anywhere in the booking flow.
export interface SelectedDateRange {
  startDate: string | null; // ISO date string, e.g. "2026-05-20"
  durationDays: number;
}

export interface GuestCounts {
  adults: number;
  children: number;
}

export interface ContactDetails {
  fullName: string;
  email: string;
  phone: string;
  specialRequests: string;
}

export type PaymentMethodId = 'card' | 'payme' | 'click';

export interface PaymentMethodOption {
  id: PaymentMethodId;
  label: string;
  description: string;
}

export interface CardDetails {
  cardNumber: string;
  expiry: string;
  cvc: string;
  nameOnCard: string;
}

export interface PriceBreakdown {
  pricePerPerson: number;
  guestCount: number;
  subtotal: number;
  serviceFee: number;
  taxes: number;
  total: number;
  currency: string;
}

export interface BookingConfirmation {
  bookingId: string;
  confirmedAt: string;
  contactEmail: string;
}

export interface BookingMutationResponse {
  _id: string;
  tourId: string;
  memberId: string;
  travelDate: string;
  guestCount: number;
  totalAmount: number;
  bookingStatus: string;
  paymentStatus: string;
  createdAt?: string;
  updatedAt?: string;
}
