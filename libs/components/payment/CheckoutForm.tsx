import React, { useState } from 'react';
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';

interface CheckoutFormProps {
	clientSecret: string;
	amount: number;
	tourTitle: string;
	onSuccess: () => void;
	onError: (msg: string) => void;
}

const CheckoutForm = ({ amount, tourTitle, onSuccess, onError }: CheckoutFormProps) => {
	const stripe = useStripe();
	const elements = useElements();
	const [loading, setLoading] = useState(false);
	const [errorMsg, setErrorMsg] = useState('');

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!stripe || !elements) return;

		setLoading(true);
		setErrorMsg('');

		const { error } = await stripe.confirmPayment({
			elements,
			confirmParams: {
				return_url: window.location.origin + '/dashboard/bookings',
			},
			redirect: 'if_required',
		});

		if (error) {
			const msg = error.message ?? 'Payment failed. Please try again.';
			setErrorMsg(msg);
			onError(msg);
			setLoading(false);
		} else {
			onSuccess();
		}
	};

	return (
		<form className="checkout-form" onSubmit={handleSubmit}>
			<h2 className="checkout-header">Complete Your Booking</h2>

			<div className="checkout-summary">
				<span className="checkout-summary__title">{tourTitle}</span>
				<span className="checkout-summary__amount">${amount.toLocaleString()}</span>
			</div>

			<PaymentElement />

			{errorMsg && <div className="checkout-error">{errorMsg}</div>}

			<button className="checkout-pay-btn" type="submit" disabled={!stripe || loading}>
				{loading ? 'Processing...' : `Pay $${amount.toLocaleString()}`}
			</button>
		</form>
	);
};

export default CheckoutForm;
