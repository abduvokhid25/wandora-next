import React, { useEffect, useState } from 'react';
import { Dialog, DialogContent, CircularProgress, Typography } from '@mui/material';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useMutation } from '@apollo/client';
import { CREATE_PAYMENT_INTENT } from '../../../apollo/user/mutation';
import CheckoutForm from './CheckoutForm';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

interface CheckoutModalProps {
	open: boolean;
	onClose: () => void;
	tourId: string;
	bookingId: string;
	amount: number;
	tourTitle: string;
}

const CheckoutModal = ({ open, onClose, tourId, bookingId, amount, tourTitle }: CheckoutModalProps) => {
	const [clientSecret, setClientSecret] = useState('');
	const [initError, setInitError] = useState('');

	const [createPaymentIntent, { loading }] = useMutation(CREATE_PAYMENT_INTENT);

	useEffect(() => {
		if (!open || !bookingId) return;

		setClientSecret('');
		setInitError('');

		createPaymentIntent({
			variables: {
				input: { tourId, bookingId, amount },
			},
		})
			.then(({ data }) => {
				setClientSecret(data?.createPaymentIntent?.clientSecret ?? '');
			})
			.catch((err) => {
				setInitError(err?.message ?? 'Failed to initialize payment.');
			});
	}, [open, bookingId]);

	const appearance = {
		theme: 'stripe' as const,
		variables: { colorPrimary: '#c9922a' },
	};

	return (
		<Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
			<DialogContent sx={{ p: 0 }}>
				{loading && !clientSecret && (
					<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, padding: 48 }}>
						<CircularProgress size={36} sx={{ color: '#c9922a' }} />
						<Typography sx={{ fontFamily: 'Plus Jakarta Sans, sans-serif', color: '#64748b', fontSize: 14 }}>
							Preparing payment...
						</Typography>
					</div>
				)}

				{initError && (
					<div style={{ padding: 32 }}>
						<Typography sx={{ color: '#ef4444', fontSize: 14, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
							{initError}
						</Typography>
					</div>
				)}

				{clientSecret && (
					<Elements stripe={stripePromise} options={{ clientSecret, appearance }}>
						<CheckoutForm
							clientSecret={clientSecret}
							amount={amount}
							tourTitle={tourTitle}
							onSuccess={() => {
								onClose();
							}}
							onError={() => {}}
						/>
					</Elements>
				)}
			</DialogContent>
		</Dialog>
	);
};

export default CheckoutModal;
