import React, { ChangeEvent, useEffect, useState } from 'react';
import { NextPage } from 'next';
import useDeviceDetect from '../../libs/hooks/useDeviceDetect';
import withLayoutBasic from '../../libs/components/layout/LayoutBasic';
import { Pagination } from '@mui/material';
import { useMutation, useQuery, useReactiveVar } from '@apollo/client';
import { useRouter } from 'next/router';
import { Tour } from '../../libs/types/tour/tour';
import { Member } from '../../libs/types/member/member';
import { Review } from '../../libs/types/review/review';
import { sweetErrorHandling, sweetMixinErrorAlert, sweetTopSmallSuccessAlert } from '../../libs/sweetAlert';
import { userVar } from '../../apollo/store';
import { ToursInquiry } from '../../libs/types/tour/tour.input';
import { ReviewsInquiry } from '../../libs/types/review/review.input';
import { Messages, REACT_APP_API_URL } from '../../libs/config';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { CREATE_REVIEW, LIKE_TARGET_TOUR, SUBSCRIBE, UNSUBSCRIBE } from '../../apollo/user/mutation';
import { GET_MEMBER, GET_REVIEWS, GET_TOURS } from '../../apollo/user/query';
import { T } from '../../libs/types/common';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import VerifiedIcon from '@mui/icons-material/Verified';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import HowToRegIcon from '@mui/icons-material/HowToReg';

export const getStaticProps = async ({ locale }: any) => ({
	props: {
		...(await serverSideTranslations(locale, ['common'])),
	},
});

const resolveTourImage = (img?: string) => {
	if (!img) return '/img/hero/hero1.jpg';
	if (img.startsWith('http') || img.startsWith('/')) return img;
	return `${REACT_APP_API_URL}/${img}`;
};

const StarRating = ({ value }: { value: number }) => (
	<span className="star-display">
		{[1, 2, 3, 4, 5].map((s) => (
			<StarIcon key={s} sx={{ fontSize: 15, color: s <= Math.round(value) ? '#e0a458' : '#ddd' }} />
		))}
	</span>
);

const GuideDetail: NextPage = ({ initialInput, initialReview, ...props }: any) => {
	const device = useDeviceDetect();
	const router = useRouter();
	const user = useReactiveVar(userVar);

	const [agentId, setAgentId] = useState<string | null>(null);
	const [agent, setAgent] = useState<Member | null>(null);
	const [searchFilter, setSearchFilter] = useState<ToursInquiry>(initialInput);
	const [agentTours, setAgentTours] = useState<Tour[]>([]);
	const [tourTotal, setTourTotal] = useState<number>(0);
	const [reviewInquiry, setReviewInquiry] = useState<ReviewsInquiry>(initialReview);
	const [agentReviews, setAgentReviews] = useState<Review[]>([]);
	const [reviewTotal, setReviewTotal] = useState<number>(0);
	const [reviewRating, setReviewRating] = useState<number>(0);
	const [reviewHover, setReviewHover] = useState<number>(0);
	const [reviewText, setReviewText] = useState<string>('');

	/** APOLLO **/
	const [subscribe] = useMutation(SUBSCRIBE);
	const [unsubscribe] = useMutation(UNSUBSCRIBE);
	const [likeTargetTour] = useMutation(LIKE_TARGET_TOUR);
	const [createReview] = useMutation(CREATE_REVIEW);

	const { refetch: getMemberRefetch } = useQuery(GET_MEMBER, {
		fetchPolicy: 'network-only',
		variables: { input: agentId },
		skip: !agentId,
		onCompleted: (data: T) => {
			setAgent(data?.getMember);
			setSearchFilter({ ...searchFilter, search: { memberId: data?.getMember?._id } });
			setReviewInquiry({ ...reviewInquiry, tourId: data?.getMember?._id });
		},
	});

	const { refetch: getToursRefetch } = useQuery(GET_TOURS, {
		fetchPolicy: 'network-only',
		variables: { input: searchFilter },
		skip: !searchFilter.search.memberId,
		notifyOnNetworkStatusChange: true,
		onCompleted: (data: T) => {
			setAgentTours(data?.getTours?.list);
			setTourTotal(data?.getTours?.metaCounter[0]?.total ?? 0);
		},
	});

	const { refetch: reviewsRefetch } = useQuery(GET_REVIEWS, {
		fetchPolicy: 'network-only',
		variables: { input: reviewInquiry },
		skip: !reviewInquiry.tourId,
		notifyOnNetworkStatusChange: true,
		onCompleted: (data: T) => {
			setAgentReviews(data?.getReviews?.list ?? []);
			setReviewTotal(data?.getReviews?.metaCounter ?? 0);
		},
	});

	/** LIFECYCLES **/
	useEffect(() => {
		if (router.query.agentId) setAgentId(router.query.agentId as string);
	}, [router]);

	/** HANDLERS **/
	const redirectToMemberPageHandler = async (memberId: string) => {
		try {
			if (memberId === user?._id) await router.push(`/mypage?memberId=${memberId}`);
			else await router.push(`/member?memberId=${memberId}`);
		} catch (error) {
			await sweetErrorHandling(error);
		}
	};

	const followHandler = async () => {
		try {
			if (!user._id) throw new Error(Messages.error2);
			const isFollowing = agent?.meFollowed?.[0]?.myFollowing;
			if (isFollowing) {
				await unsubscribe({ variables: { input: agent?._id } });
			} else {
				await subscribe({ variables: { input: agent?._id } });
			}
			await getMemberRefetch({ input: agentId });
		} catch (err: any) {
			sweetMixinErrorAlert(err.message).then();
		}
	};

	const likeTourHandler = async (id: string) => {
		try {
			if (!id) return;
			if (!user._id) throw new Error(Messages.error2);
			await likeTargetTour({ variables: { input: id } });
			await getToursRefetch({ input: searchFilter });
			await sweetTopSmallSuccessAlert('success', 800);
		} catch (err: any) {
			sweetMixinErrorAlert(err.message).then();
		}
	};

	const createReviewHandler = async () => {
		try {
			if (!reviewText.trim()) return;
			if (reviewRating === 0) return sweetMixinErrorAlert('Please select a rating').then();
			if (!user._id) throw new Error(Messages.error2);
			if (!agentId) return;

			await createReview({
				variables: {
					input: {
						tourId: agentId,
						reviewGroup: 'GUIDE',
						reviewContent: reviewText.trim(),
						reviewRating,
					},
				},
			});

			setReviewText('');
			setReviewRating(0);
			setReviewHover(0);
			await reviewsRefetch({ input: reviewInquiry });
			await sweetTopSmallSuccessAlert('Review submitted!', 800);
		} catch (err: any) {
			sweetMixinErrorAlert(err.message).then();
		}
	};

	const tourPaginationHandler = async (event: ChangeEvent<unknown>, value: number) => {
		searchFilter.page = value;
		setSearchFilter({ ...searchFilter });
	};

	const reviewPaginationHandler = async (event: ChangeEvent<unknown>, value: number) => {
		setReviewInquiry({ ...reviewInquiry, page: value });
	};

	const avgRating =
		agentReviews.length > 0
			? agentReviews.reduce((sum, r) => sum + r.reviewRating, 0) / agentReviews.length
			: agent?.memberRank ?? 0;

	const ratingBreakdown = [5, 4, 3, 2, 1].map((star) => ({
		star,
		count: agentReviews.filter((r) => Math.round(r.reviewRating) === star).length,
	}));

	const isFollowing = agent?.meFollowed?.[0]?.myFollowing;
	const heroImage = agent?.memberImage ? `${REACT_APP_API_URL}/${agent.memberImage}` : '/img/hero/ChatGPT Image Jun 18, 2026, 10_11_04 PM.png';

	if (device === 'mobile') {
		return <div>GUIDE DETAIL PAGE MOBILE</div>;
	}

	return (
		<div className="guide-detail-page">
			{/* ── HERO ── */}
			<div className="gdp-hero" style={{ backgroundImage: `url(${heroImage})` }}>
				<div className="gdp-hero__overlay" />
			</div>

			<div className="gdp-container">
				{/* ── PROFILE CARD ── */}
				<div className="gdp-profile">
					<div className="gdp-profile__left">
						<img
							className="gdp-profile__avatar"
							src={heroImage}
							alt={agent?.memberNick}
							onClick={() => redirectToMemberPageHandler(agent?._id as string)}
						/>
						<div className="gdp-profile__info">
							<div className="gdp-profile__name-row">
								<h1 className="gdp-profile__name">{agent?.memberFullName ?? agent?.memberNick}</h1>
								<VerifiedIcon sx={{ color: '#e0a458', fontSize: 22 }} />
							</div>
							<span className="gdp-profile__subtitle">Professional Guide</span>
							<div className="gdp-profile__meta">
								<span className="gdp-profile__meta-item">
									<StarIcon sx={{ fontSize: 16, color: '#e0a458' }} />
									<strong>{Number(avgRating).toFixed(1)}</strong>
									<span className="gdp-profile__meta-sub">({reviewTotal} reviews)</span>
								</span>
								{agent?.memberPhone && (
									<span className="gdp-profile__meta-item">
										<PhoneOutlinedIcon sx={{ fontSize: 15, color: '#8a8f99' }} />
										{agent.memberPhone}
									</span>
								)}
								{agent?.memberAddress && (
									<span className="gdp-profile__meta-item">
										<LocationOnOutlinedIcon sx={{ fontSize: 15, color: '#8a8f99' }} />
										{agent.memberAddress}
									</span>
								)}
							</div>
						</div>
					</div>
					<div className="gdp-profile__right">
						<button
							className={`gdp-follow-btn${isFollowing ? ' following' : ''}`}
							onClick={followHandler}
						>
							{isFollowing ? (
								<><HowToRegIcon sx={{ fontSize: 18 }} /> Following</>
							) : (
								<><PersonAddAlt1Icon sx={{ fontSize: 18 }} /> Follow Guide</>
							)}
						</button>
						<span className="gdp-profile__likes">
							<FavoriteIcon sx={{ fontSize: 16, color: '#e82d2d' }} />
							{agent?.memberLikes ?? 0} likes
						</span>
					</div>
				</div>

				{/* ── TOURS SECTION ── */}
				<div className="gdp-section">
					<div className="gdp-section__header">
						<h2 className="gdp-section__title">Tours by {agent?.memberNick}</h2>
						{tourTotal > 4 && (
							<button className="gdp-section__link" onClick={() => router.push('/tours')}>
								View all tours →
							</button>
						)}
					</div>

					{agentTours.length === 0 ? (
						<div className="gdp-empty">No tours found for this guide.</div>
					) : (
						<>
							<div className="gdp-tours-grid">
								{agentTours.slice(0, 4).map((tour) => (
									<div
										key={tour._id}
										className="gdp-tour-card"
										onClick={() => router.push(`/tours/detail?id=${tour._id}`)}
									>
										<div
											className="gdp-tour-card__img"
											style={{ backgroundImage: `url(${resolveTourImage(tour.tourImages?.[0])})` }}
										>
											<button
												className="gdp-tour-card__like"
												onClick={(e) => { e.stopPropagation(); likeTourHandler(tour._id); }}
											>
												{tour.meLiked?.[0]?.myFavorite
													? <FavoriteIcon sx={{ fontSize: 16, color: '#e82d2d' }} />
													: <FavoriteBorderIcon sx={{ fontSize: 16 }} />
												}
											</button>
										</div>
										<div className="gdp-tour-card__body">
											<p className="gdp-tour-card__title">{tour.tourTitle}</p>
											<p className="gdp-tour-card__sub">
												{tour.tourDuration} Days · {String(tour.tourDestination).replace(/_/g, ' ')}
											</p>
											<div className="gdp-tour-card__foot">
												<span className="gdp-tour-card__rating">
													<StarIcon sx={{ fontSize: 13, color: '#e0a458' }} />
													{Number(tour.tourRating ?? 0).toFixed(1)}
												</span>
												<span className="gdp-tour-card__price">${tour.tourPrice}</span>
											</div>
										</div>
									</div>
								))}
							</div>
							{tourTotal > 4 && (
								<div className="gdp-pagination">
									<Pagination
										page={searchFilter.page}
										count={Math.ceil(tourTotal / searchFilter.limit) || 1}
										onChange={tourPaginationHandler}
										shape="circular"
										color="primary"
									/>
								</div>
							)}
						</>
					)}
				</div>

				{/* ── REVIEWS SECTION ── */}
				<div className="gdp-section gdp-reviews-wrap">
					{/* Left — overall rating + breakdown + list */}
					<div className="gdp-reviews-left">
						<h2 className="gdp-section__title">Reviews ({reviewTotal})</h2>

						{reviewTotal > 0 && (
							<div className="gdp-rating-summary">
								<div className="gdp-rating-big">
									<span className="gdp-rating-number">{Number(avgRating).toFixed(1)}</span>
									<StarRating value={avgRating} />
									<span className="gdp-rating-sub">Based on {reviewTotal} reviews</span>
								</div>
								<div className="gdp-rating-bars">
									{ratingBreakdown.map(({ star, count }) => (
										<div key={star} className="gdp-rating-bar-row">
											<span>{star}★</span>
											<div className="gdp-rating-bar-track">
												<div
													className="gdp-rating-bar-fill"
													style={{ width: reviewTotal > 0 ? `${(count / reviewTotal) * 100}%` : '0%' }}
												/>
											</div>
											<span>{count}</span>
										</div>
									))}
								</div>
							</div>
						)}

						<div className="gdp-review-list">
							{agentReviews.map((review) => {
								const rImg = review.memberData?.memberImage
									? `${REACT_APP_API_URL}/${review.memberData.memberImage}`
									: '/img/profile/defaultUser.svg';
								return (
									<div key={review._id} className="gdp-review-card">
										<div className="gdp-review-card__top">
											<img src={rImg} alt="" className="gdp-review-card__avatar" />
											<div className="gdp-review-card__meta">
												<strong>{review.memberData?.memberNick}</strong>
												<div className="gdp-review-card__stars">
													{[1, 2, 3, 4, 5].map((s) => (
														<StarIcon key={s} sx={{ fontSize: 13, color: s <= review.reviewRating ? '#e0a458' : '#ddd' }} />
													))}
													<span>{review.reviewRating}/5</span>
												</div>
											</div>
											<span className="gdp-review-card__date">
												{new Date(review.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
											</span>
										</div>
										<p className="gdp-review-card__text">{review.reviewContent}</p>
									</div>
								);
							})}
						</div>

						{Math.ceil(reviewTotal / reviewInquiry.limit) > 1 && (
							<div className="gdp-pagination">
								<Pagination
									page={reviewInquiry.page}
									count={Math.ceil(reviewTotal / reviewInquiry.limit)}
									onChange={reviewPaginationHandler}
									shape="circular"
									color="primary"
								/>
							</div>
						)}
					</div>

					{/* Right — Leave a Review */}
					<div className="gdp-reviews-right">
						<div className="gdp-leave-review">
							<h3 className="gdp-leave-review__title">Leave a Review</h3>
							<p className="gdp-leave-review__sub">Share your experience with {agent?.memberNick} and help other travelers.</p>

							<div className="gdp-leave-review__section">
								<label>Rating</label>
								<div className="gdp-star-input">
									{[1, 2, 3, 4, 5].map((star) => (
										<span
											key={star}
											className={`gdp-star${star <= (reviewHover || reviewRating) ? ' active' : ''}`}
											onClick={() => setReviewRating(star)}
											onMouseEnter={() => setReviewHover(star)}
											onMouseLeave={() => setReviewHover(0)}
										>
											★
										</span>
									))}
								</div>
							</div>

							<div className="gdp-leave-review__section">
								<label>Your Review</label>
								<textarea
									className="gdp-leave-review__textarea"
									placeholder="Write your review here..."
									value={reviewText}
									onChange={(e) => setReviewText(e.target.value)}
									rows={5}
								/>
							</div>

							<button
								className="gdp-leave-review__submit"
								disabled={!reviewText.trim() || reviewRating === 0 || !user._id}
								onClick={createReviewHandler}
							>
								Submit Review
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

GuideDetail.defaultProps = {
	initialInput: {
		page: 1,
		limit: 4,
		search: { memberId: '' },
	},
	initialReview: {
		page: 1,
		limit: 5,
		tourId: '',
	},
};

export default withLayoutBasic(GuideDetail);
