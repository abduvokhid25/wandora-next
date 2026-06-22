import React from 'react';
import { NextPage } from 'next';
import { useRouter } from 'next/router';
import CheckoutPage from '../../libs/components/checkout/CheckoutPage';

const BookingPage: NextPage = () => {
	const router = useRouter();
	const tourId = router.query.tourId as string | undefined;

	return <CheckoutPage tourId={tourId} />;
};

export default BookingPage;
