import React, { useEffect, useState } from 'react';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useMutation } from '@apollo/client';
import { useRouter } from 'next/router';
import { CREATE_BOOKING, CREATE_PAYMENT_INTENT, CONFIRM_PAYMENT } from '../../../../apollo/user/mutation';
import { ArrowLeft, Lock } from '../CheckoutIcons';
import styles from '../styles/Checkout.module.scss';
import { PriceBreakdown } from '../../../types/checkout/checkout.types';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

interface PaymentStepProps {
	tourId: string;
	travelDate: string;
	totalGuests: number;
	priceBreakdown: PriceBreakdown;
	onBack: () => void;
	onSuccess: (bookingId: string) => void;
}

interface StripeFormProps {
	bookingId: string;
	total: number;
	onSuccess: (bookingId: string) => void;
	confirmPaymentMutation: (opts: { variables: { paymentIntentId: string } }) => Promise<any>;
}

function StripeForm({ bookingId, total, onSuccess, confirmPaymentMutation }: StripeFormProps) {
	const stripe = useStripe();
	const elements = useElements();
	const router = useRouter();
	const [loading, setLoading] = useState(false);
	const [errorMsg, setErrorMsg] = useState('');

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!stripe || !elements) return;
		setLoading(true);
		setErrorMsg('');

		// 1. Stripe to'lov
		const { error, paymentIntent } = await stripe.confirmPayment({
			elements,
			confirmParams: { return_url: `${window.location.origin}/dashboard/bookings` },
			redirect: 'if_required',
		});

		if (error) {
			setErrorMsg(error.message ?? 'Payment failed. Please try again.');
			setLoading(false);
			return;
		}

		// 2. Backend ga tasdiqlash
		try {
			await confirmPaymentMutation({
				variables: { paymentIntentId: paymentIntent!.id },
			});
		} catch (_) {
			// to'lov muvaffaqiyatli — backend xatosi foydalanuvchini to'xtatmasin
		}

		// 3. Redirect
		onSuccess(bookingId);
		router.push('/dashboard/bookings');
	};

	return (
		<form onSubmit={handleSubmit}>
			<PaymentElement />
			{errorMsg && <p className={styles.paymentError}>{errorMsg}</p>}
			<button
				className={styles.btnPrimary}
				type="submit"
				disabled={!stripe || loading}
				style={{ width: '100%', marginTop: 24, justifyContent: 'center' }}
			>
				<Lock size={16} />
				{loading ? 'Processing...' : `Pay $${total.toLocaleString()}`}
			</button>
		</form>
	);
}

export default function PaymentStep({ tourId, travelDate, totalGuests, priceBreakdown, onBack, onSuccess }: PaymentStepProps) {
	const [clientSecret, setClientSecret] = useState('');
	const [bookingId, setBookingId] = useState('');
	const [initError, setInitError] = useState('');
	const [loading, setLoading] = useState(true);

	const [createBooking] = useMutation(CREATE_BOOKING);
	const [createPaymentIntent] = useMutation(CREATE_PAYMENT_INTENT);
	const [confirmPayment] = useMutation(CONFIRM_PAYMENT);

	useEffect(() => {
		const init = async () => {
			try {
				const { data: bookingData } = await createBooking({
					variables: {
						input: {
							tourId,
							travelDate: new Date(`${travelDate}T00:00:00`).toISOString(),
							guestCount: totalGuests,
							totalAmount: priceBreakdown.total,
						},
					},
				});

				const booking = bookingData?.createBooking;
				if (!booking?._id) throw new Error('Could not create booking.');
				setBookingId(booking._id);

				const { data: intentData } = await createPaymentIntent({
					variables: {
						input: { tourId, bookingId: booking._id, amount: priceBreakdown.total },
					},
				});

				const secret = intentData?.createPaymentIntent?.clientSecret;
				if (!secret) throw new Error('Could not initialize payment.');
				setClientSecret(secret);
			} catch (err: any) {
				setInitError(
					err?.graphQLErrors?.[0]?.message ?? err?.message ?? 'Failed to initialize payment.',
				);
			} finally {
				setLoading(false);
			}
		};

		init();
	}, []);

	const appearance = {
		theme: 'stripe' as const,
		variables: { colorPrimary: '#c9922a', fontFamily: 'Plus Jakarta Sans, sans-serif' },
	};

	return (
		<div className={styles.stepCard}>
			<h2 className={styles.stepTitle}>Secure Payment</h2>
			<p className={styles.stepSubtitle}>Your payment is encrypted and secure.</p>

			{loading && (
				<div className={styles.paymentLoading}>
					<div className={styles.paymentLoadingSpinner} />
					<span>Preparing secure payment...</span>
				</div>
			)}

			{initError && <p className={styles.paymentError}>{initError}</p>}

			{clientSecret && (
				<Elements stripe={stripePromise} options={{ clientSecret, appearance }}>
					<StripeForm
						bookingId={bookingId}
						total={priceBreakdown.total}
						onSuccess={onSuccess}
						confirmPaymentMutation={confirmPayment}
					/>
				</Elements>
			)}

			{!loading && (
				<div className={styles.stepFooter} style={{ marginTop: 20 }}>
					<button className={styles.btnSecondary} onClick={onBack}>
						<ArrowLeft size={16} />
						Back
					</button>
				</div>
			)}
		</div>
	);
}
