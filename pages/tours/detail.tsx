import React, { ChangeEvent, useEffect, useState } from 'react';
import { NextPage } from 'next';
import { useRouter } from 'next/router';
import { useMutation, useQuery, useReactiveVar } from '@apollo/client';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import withLayoutFull from '../../libs/components/layout/LayoutFull';
import TourDetailPage from '../../libs/components/tour/detail/TourDetailPage';
import { GET_REVIEWS, GET_TOURS, GET_TOUR } from '../../apollo/user/query';
import { CREATE_REVIEW, LIKE_TARGET_TOUR } from '../../apollo/user/mutation';
import { userVar } from '../../apollo/store';
import { Tour } from '../../libs/types/tour/tour';
import { Review } from '../../libs/types/review/review';
import { ReviewsInquiry } from '../../libs/types/review/review.input';
import { Direction, Message } from '../../libs/enums/common.enum';
import { T } from '../../libs/types/common';
import { sweetErrorHandling, sweetMixinErrorAlert, sweetTopSmallSuccessAlert } from '../../libs/sweetAlert';

export const getStaticProps = async ({ locale }: any) => ({
	props: {
		...(await serverSideTranslations(locale, ['common'])),
	},
});

interface TourDetailProps {
	initialReview: ReviewsInquiry;
}

const TourDetail: NextPage<TourDetailProps> = ({ initialReview }) => {
	const router = useRouter();
	const user = useReactiveVar(userVar);

	const [tourId, setTourId] = useState<string>('');
	const [tour, setTour] = useState<Tour | null>(null);
	const [destinationTours, setDestinationTours] = useState<Tour[]>([]);
	const [reviewInquiry, setReviewInquiry] = useState<ReviewsInquiry>(initialReview);
	const [tourReviews, setTourReviews] = useState<Review[]>([]);
	const [reviewTotal, setReviewTotal] = useState<number>(0);
	const [reviewRating, setReviewRating] = useState<number>(0);
	const [reviewText, setReviewText] = useState<string>('');

	const [likeTargetTour] = useMutation(LIKE_TARGET_TOUR);
	const [createReview] = useMutation(CREATE_REVIEW);

	const { loading: getTourLoading, refetch: getTourRefetch } = useQuery(GET_TOUR, {
		fetchPolicy: 'network-only',
		variables: { input: tourId },
		skip: !tourId,
		notifyOnNetworkStatusChange: true,
		onCompleted: (data: T) => {
			if (data?.getTour) setTour(data.getTour);
		},
	});

	const { refetch: getToursRefetch } = useQuery(GET_TOURS, {
		fetchPolicy: 'cache-and-network',
		variables: {
			input: {
				page: 1,
				limit: 5,
				sort: 'createdAt',
				direction: Direction.DESC,
				search: { destinationList: tour?.tourDestination ? [tour.tourDestination] : [] },
			},
		},
		skip: !tour?.tourDestination,
		notifyOnNetworkStatusChange: true,
		onCompleted: (data: T) => {
			if (data?.getTours?.list) setDestinationTours(data.getTours.list);
		},
	});

	const { refetch: getReviewsRefetch } = useQuery(GET_REVIEWS, {
		fetchPolicy: 'cache-and-network',
		variables: { input: reviewInquiry },
		skip: !reviewInquiry.tourId,
		notifyOnNetworkStatusChange: true,
		onCompleted: (data: T) => {
			setTourReviews(data?.getReviews?.list ?? []);
			setReviewTotal(data?.getReviews?.metaCounter ?? 0);
		},
	});

	useEffect(() => {
		const nextTourId = router.query.id as string | undefined;
		if (!nextTourId) return;
		setTourId(nextTourId);
		setReviewInquiry((current) => ({ ...current, page: 1, tourId: nextTourId }));
	}, [router.query.id]);

	useEffect(() => {
		if (!reviewInquiry.tourId) return;
		getReviewsRefetch({ input: reviewInquiry });
	}, [reviewInquiry, getReviewsRefetch]);

	const likeTourHandler = async () => {
		try {
			if (!tour?._id) return;
			if (!user?._id) throw new Error(Message.NOT_AUTHENTICATED);
			await likeTargetTour({ variables: { input: tour._id } });
			await getTourRefetch({ input: tour._id });
			if (tour.tourDestination) {
				await getToursRefetch({
					input: {
						page: 1, limit: 5, sort: 'createdAt', direction: Direction.DESC,
						search: { destinationList: [tour.tourDestination] },
					},
				});
			}
			await sweetTopSmallSuccessAlert('success', 800);
		} catch (error: any) {
			await sweetMixinErrorAlert(error.message);
		}
	};

	const reviewPaginationHandler = (_event: ChangeEvent<unknown>, value: number) => {
		setReviewInquiry((current) => ({ ...current, page: value }));
	};

	const createReviewHandler = async () => {
		try {
			if (!user?._id) throw new Error(Message.NOT_AUTHENTICATED);
			if (!reviewText.trim()) return;
			if (reviewRating === 0) return sweetMixinErrorAlert('Please select a rating').then();
			if (!tourId) return;

			await createReview({
				variables: {
					input: {
						tourId,
						reviewGroup: 'TOUR',
						reviewContent: reviewText.trim(),
						reviewRating,
					},
				},
			});

			setReviewText('');
			setReviewRating(0);
			await getReviewsRefetch({ input: reviewInquiry });
			await sweetTopSmallSuccessAlert('Review submitted!', 800);
		} catch (error: any) {
			await sweetErrorHandling(error);
		}
	};

	return (
		<TourDetailPage
			tour={tour}
			loading={getTourLoading}
			destinationTours={destinationTours}
			reviews={tourReviews}
			reviewTotal={reviewTotal}
			reviewInquiry={reviewInquiry}
			reviewRating={reviewRating}
			reviewText={reviewText}
			userId={user?._id}
			onLike={likeTourHandler}
			onRatingChange={setReviewRating}
			onReviewTextChange={setReviewText}
			onReviewSubmit={createReviewHandler}
			onReviewPageChange={reviewPaginationHandler}
		/>
	);
};

TourDetail.defaultProps = {
	initialReview: {
		page: 1,
		limit: 5,
		tourId: '',
	},
};

export default withLayoutFull(TourDetail);
