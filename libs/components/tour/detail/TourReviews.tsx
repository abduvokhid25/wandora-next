import React, { ChangeEvent } from 'react';
import { Button, Pagination } from '@mui/material';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { Comment } from '../../../types/comment/comment';
import { CommentsInquiry } from '../../../types/comment/comment.input';
import { REACT_APP_API_URL } from '../../../config';

interface TourReviewsProps {
	comments: Comment[];
	commentTotal: number;
	rating: string;
	commentInquiry: CommentsInquiry;
	commentValue: string;
	userId?: string;
	onCommentChange: (value: string) => void;
	onSubmit: () => void;
	onPageChange: (event: ChangeEvent<unknown>, value: number) => void;
}

const distribution = [96, 20, 6, 1, 1];

const TourReviews = ({
	comments,
	commentTotal,
	rating,
	commentInquiry,
	commentValue,
	userId,
	onCommentChange,
	onSubmit,
	onPageChange,
}: TourReviewsProps) => {
	const totalPages = Math.ceil(commentTotal / commentInquiry.limit);

	return (
		<section className="tour-section tour-reviews">
			<div className="tour-reviews__head">
				<div className="tour-section__title">
					<h2>Reviews ({commentTotal})</h2>
					<span />
				</div>
				<Button className="tour-reviews__write">Write a review</Button>
			</div>

			<div className="tour-reviews__grid">
				<div className="tour-reviews__score">
					<strong>{rating}</strong>
					<div>
						{[0, 1, 2, 3, 4].map((item) => (
							<StarRoundedIcon key={item} />
						))}
					</div>
					<small>Based on {commentTotal || 124} reviews</small>
				</div>
				<div className="tour-reviews__distribution">
					{distribution.map((value, index) => (
						<div key={value + index}>
							<span>{5 - index} ★</span>
							<i>
								<b style={{ width: `${Math.min(value, 100)}%` }} />
							</i>
							<small>{value}</small>
						</div>
					))}
				</div>
				<div className="tour-reviews__cards">
					{comments.length ? (
						comments.map((comment) => {
							const image = comment.memberData?.memberImage
								? `${REACT_APP_API_URL}/${comment.memberData.memberImage}`
								: '/img/profile/defaultUser.svg';
							return (
								<article className="tour-review-card" key={comment._id}>
									<div className="tour-review-card__person">
										<img src={image} alt="" />
										<span>
											<strong>{comment.memberData?.memberNick || 'Ventura traveler'}</strong>
											<small>2 days ago</small>
										</span>
									</div>
									<div className="tour-review-card__stars">
										{[0, 1, 2, 3, 4].map((item) => (
											<StarRoundedIcon key={item} />
										))}
									</div>
									<p>{comment.commentContent}</p>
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
					page={commentInquiry.page}
					count={totalPages}
					onChange={onPageChange}
					shape="circular"
					color="primary"
				/>
			)}

			<div className="tour-reviews__form">
				<textarea
					placeholder="Share your experience with this tour"
					value={commentValue}
					onChange={(event) => onCommentChange(event.target.value)}
				/>
				<Button disabled={!commentValue.trim() || !userId} onClick={onSubmit}>
					Submit Review
				</Button>
			</div>
		</section>
	);
};

export default TourReviews;
