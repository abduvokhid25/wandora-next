import React, { ChangeEvent, useState } from 'react';
import { Button, CircularProgress, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import { Tour } from '../../../types/tour/tour';
import { Review } from '../../../types/review/review';
import { ReviewsInquiry } from '../../../types/review/review.input';
import BookingSidebar from './BookingSidebar';
import NeedHelpCard from './NeedHelpCard';
import SimilarTours from './SimilarTours';
import TourBreadcrumb from './TourBreadcrumb';
import TourGallery from './TourGallery';
import TourHighlightsCard from './TourHighlightsCard';
import TourIncluded from './TourIncluded';
import TourItinerary from './TourItinerary';
import TourOverview from './TourOverview';
import TourQuickInfo from './TourQuickInfo';
import TourReviews from './TourReviews';
import { clampText, getBadgeLabel, getTourImages, getTourRating } from './tourDetail.utils';

interface TourDetailPageProps {
	tour: Tour | null;
	loading: boolean;
	destinationTours: Tour[];
	reviews: Review[];
	reviewTotal: number;
	reviewInquiry: ReviewsInquiry;
	reviewRating: number;
	reviewText: string;
	userId?: string;
	onLike: () => void;
	onRatingChange: (value: number) => void;
	onReviewTextChange: (value: string) => void;
	onReviewSubmit: () => void;
	onReviewPageChange: (event: ChangeEvent<unknown>, value: number) => void;
}

const sectionVariants = {
	hidden: { opacity: 0, y: 24 },
	show: { opacity: 1, y: 0 },
};

const TourDetailPage = ({
	tour,
	loading,
	destinationTours,
	reviews,
	reviewTotal,
	reviewInquiry,
	reviewRating,
	reviewText,
	userId,
	onLike,
	onRatingChange,
	onReviewTextChange,
	onReviewSubmit,
	onReviewPageChange,
}: TourDetailPageProps) => {
	const [expanded, setExpanded] = useState(false);

	if (loading) {
		return (
			<Stack className="tour-detail-loading">
				<CircularProgress size="4rem" />
			</Stack>
		);
	}

	if (!tour) {
		return <div className="tour-detail-empty">Tour not found</div>;
	}

	const rating = getTourRating(tour);
	const reviewCount = reviewTotal || tour.tourComments || 0;
	const images = getTourImages(tour);
	const isLiked = Boolean(tour.meLiked?.[0]?.myFavorite);
	const description = clampText(
		tour.tourDesc,
		'Explore rich history, vibrant culture, iconic landmarks, and unforgettable local experiences with a carefully planned Ventura journey.',
	);
	const visibleDescription = expanded || description.length < 220 ? description : `${description.slice(0, 220)}...`;

	return (
		<div id="tour-detail-page">
			<div className="container">
				<TourBreadcrumb title={tour.tourTitle} />
				<TourGallery images={images} badge={getBadgeLabel(tour)} rating={rating} reviewCount={reviewCount} />

				<div className="tour-detail-layout">
					<motion.main
						className="tour-detail-main"
						initial="hidden"
						animate="show"
						variants={{
							hidden: {},
							show: { transition: { staggerChildren: 0.09 } },
						}}
					>
						<motion.div variants={sectionVariants}>
							<TourOverview tour={tour} isLiked={isLiked} onLike={onLike} />
							<TourQuickInfo tour={tour} rating={rating} reviewCount={reviewCount} />
						</motion.div>

						<motion.section className="tour-section tour-about" variants={sectionVariants}>
							<div className="tour-section__title">
								<h2>About this tour</h2>
								<span />
							</div>
							<p>{visibleDescription}</p>
							<Button onClick={() => setExpanded((current) => !current)}>{expanded ? 'Read less' : 'Read more'}</Button>
						</motion.section>

						<motion.div variants={sectionVariants}>
							<TourIncluded includes={tour.tourIncludes} />
						</motion.div>
						<motion.div variants={sectionVariants}>
							<TourItinerary />
						</motion.div>
						<motion.div variants={sectionVariants}>
							<TourReviews
								reviews={reviews}
								reviewTotal={reviewTotal}
								rating={rating}
								reviewInquiry={reviewInquiry}
								reviewText={reviewText}
								reviewRating={reviewRating}
								userId={userId}
								onRatingChange={onRatingChange}
								onReviewTextChange={onReviewTextChange}
								onSubmit={onReviewSubmit}
								onPageChange={onReviewPageChange}
							/>
						</motion.div>
						<SimilarTours tours={destinationTours.filter((item) => item._id !== tour._id)} />
					</motion.main>

					<motion.aside
						className="tour-detail-side"
						initial={{ opacity: 0, x: 26 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
					>
						<BookingSidebar tour={tour} rating={rating} reviewCount={reviewCount} isLiked={isLiked} onLike={onLike} />
						<TourHighlightsCard />
						<NeedHelpCard />
					</motion.aside>
				</div>
			</div>
		</div>
	);
};

export default TourDetailPage;
