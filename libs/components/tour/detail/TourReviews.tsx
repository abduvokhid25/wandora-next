import React, { ChangeEvent } from 'react';
import { Button, Pagination } from '@mui/material';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import { Review } from '../../../types/review/review';
import { ReviewsInquiry } from '../../../types/review/review.input';
import { REACT_APP_API_URL } from '../../../config';

interface TourReviewsProps {
	reviews: Review[];
	reviewTotal: number;
	rating: string;
	reviewInquiry: ReviewsInquiry;
	reviewText: string;
	reviewRating: number;
	userId?: string;
	onRatingChange: (value: number) => void;
	onReviewTextChange: (value: string) => void;
	onSubmit: () => void;
	onPageChange: (event: ChangeEvent<unknown>, value: number) => void;
}

const formatDate = (date: Date) => {
	try {
		return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
	} catch {
		return '';
	}
};

const TourReviews = ({
	reviews,
	reviewTotal,
	rating,
	reviewInquiry,
	reviewText,
	reviewRating,
	userId,
	onRatingChange,
	onReviewTextChange,
	onSubmit,
	onPageChange,
}: TourReviewsProps) => {
	const totalPages = Math.ceil(reviewTotal / reviewInquiry.limit);

	const distribution = [5, 4, 3, 2, 1].map((star) => ({
		star,
		count: reviews.filter((r) => Math.round(r.reviewRating) === star).length,
	}));
	const maxCount = Math.max(...distribution.map((d) => d.count), 1);

	const displayRating = reviews.length
		? (reviews.reduce((sum, r) => sum + (r.reviewRating || 0), 0) / reviews.length).toFixed(1)
		: rating === '0.0'
		? '–'
		: rating;

	return (
		<section className="tour-section tour-reviews">
			<div className="tour-reviews__head">
				<div className="tour-section__title">
					<h2>Reviews ({reviewTotal})</h2>
					<span />
				</div>
				<Button className="tour-reviews__write">Write a review</Button>
			</div>

			<div className="tour-reviews__grid">
				<div className="tour-reviews__score">
					<strong>{displayRating}</strong>
					<div>
						{[0, 1, 2, 3, 4].map((item) => (
							<StarRoundedIcon key={item} />
						))}
					</div>
					<small>Based on {reviewTotal} reviews</small>
				</div>

				<div className="tour-reviews__distribution">
					{distribution.map(({ star, count }) => (
						<div key={star}>
							<span>{star} ★</span>
							<i>
								<b style={{ width: reviewTotal > 0 ? `${(count / maxCount) * 100}%` : '0%' }} />
							</i>
							<small>{count}</small>
						</div>
					))}
				</div>

				<div className="tour-reviews__cards">
					{reviews.length ? (
						reviews.map((review) => {
							const image = review.memberData?.memberImage
								? `${REACT_APP_API_URL}/${review.memberData.memberImage}`
								: '/img/profile/defaultUser.svg';
							const stars = Math.round(review.reviewRating);
							return (
								<article className="tour-review-card" key={review._id}>
									<div className="tour-review-card__person">
										<img src={image} alt="" />
										<span>
											<strong>{review.memberData?.memberNick || 'Ventura traveler'}</strong>
											<small>{formatDate(review.createdAt)}</small>
										</span>
									</div>
									<div className="tour-review-card__stars">
										{[1, 2, 3, 4, 5].map((item) =>
											item <= stars ? (
												<StarRoundedIcon key={item} style={{ color: '#e0a458' }} />
											) : (
												<StarBorderRoundedIcon key={item} style={{ color: '#ddd' }} />
											),
										)}
									</div>
									<p>{review.reviewContent}</p>
								</article>
							);
						})
					) : (
						<div className="tour-review-card tour-review-card--empty">No reviews yet</div>
					)}
				</div>
			</div>

			{totalPages > 1 && (
				<Pagination
					className="tour-reviews__pagination"
					page={reviewInquiry.page}
					count={totalPages}
					onChange={onPageChange}
					shape="circular"
					color="primary"
				/>
			)}

			<div className="tour-reviews__form">
				<div className="tour-reviews__form-stars">
					{[1, 2, 3, 4, 5].map((star) =>
						star <= reviewRating ? (
							<StarRoundedIcon
								key={star}
								className="review-star active"
								onClick={() => onRatingChange(star)}
							/>
						) : (
							<StarBorderRoundedIcon
								key={star}
								className="review-star"
								onClick={() => onRatingChange(star)}
							/>
						),
					)}
				</div>
				<textarea
					placeholder="Share your experience with this tour"
					value={reviewText}
					onChange={(event) => onReviewTextChange(event.target.value)}
				/>
				<Button disabled={!reviewText.trim() || !userId || reviewRating === 0} onClick={onSubmit}>
					Submit Review
				</Button>
			</div>
		</section>
	);
};

export default TourReviews;
