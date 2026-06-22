import React, { useEffect, useMemo, useState } from 'react';
import { Box, Stack } from '@mui/material';
import { useApolloClient, useQuery } from '@apollo/client';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import StarOutlineIcon from '@mui/icons-material/StarOutline';
import { GET_REVIEWS, GET_TOURS } from '../../../apollo/user/query';
import { REACT_APP_API_URL } from '../../config';
import { Direction } from '../../enums/common.enum';
import { Review } from '../../types/review/review';
import { Tour } from '../../types/tour/tour';
import { ToursInquiry } from '../../types/tour/tour.input';

interface TestimonialView extends Review {
	tour?: Tour;
}

const toursInput: ToursInquiry = {
	page: 1,
	limit: 8,
	sort: 'tourRank',
	direction: Direction.DESC,
	search: {},
};

const resolveUploadUrl = (path?: string) => {
	if (!path) return '';
	if (path.startsWith('http')) return path;
	return `${REACT_APP_API_URL}/${path}`;
};

const Stars = ({ rating }: { rating: number }) => {
	const normalizedRating = Math.max(0, Math.min(5, Math.round(rating || 0)));

	return (
		<Box component="div" className="testimonial-card__stars">
			{Array.from({ length: 5 }).map((_, index) =>
				index < normalizedRating ? <StarIcon key={index} /> : <StarBorderIcon key={index} />,
			)}
		</Box>
	);
};

const TestimonialCard = ({ testimonial, featured }: { testimonial: TestimonialView; featured?: boolean }) => {
	const member = testimonial.memberData;
	const memberName = member?.memberFullName || member?.memberNick || 'Ventura traveler';
	const destination = testimonial.tour?.tourDestination?.replace(/_/g, ' ') || member?.memberAddress || 'Ventura journey';
	const backgroundImage = resolveUploadUrl(testimonial.reviewImages?.[0] || testimonial.tour?.tourImages?.[0]);
	const avatarImage = resolveUploadUrl(member?.memberImage);

	return (
		<Stack
			className={`testimonial-card${featured ? ' testimonial-card--featured' : ''}`}
			style={{
				backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
			}}
		>
			<Box component="div" className="testimonial-card__shade" />
			<Box component="div" className="testimonial-card__content">
				<Stars rating={testimonial.reviewRating} />
				<p>“{testimonial.reviewContent}”</p>
				<Box component="span" className="testimonial-card__line" />
				<Box component="div" className="testimonial-card__person">
					<Box
						component="div"
						className="testimonial-card__avatar"
						style={{
							backgroundImage: avatarImage ? `url(${avatarImage})` : undefined,
						}}
					/>
					<Box component="div">
						<strong>{memberName}</strong>
						<span>{testimonial.tour?.tourTitle || testimonial.reviewGroup}</span>
						<small>
							<LocationOnIcon />
							{destination}
						</small>
					</Box>
				</Box>
			</Box>
		</Stack>
	);
};

const Testimonials = () => {
	const client = useApolloClient();
	const [testimonials, setTestimonials] = useState<TestimonialView[]>([]);

	const { data: toursData } = useQuery(GET_TOURS, {
		fetchPolicy: 'cache-and-network',
		variables: { input: toursInput },
	});

	useEffect(() => {
		const tours: Tour[] = toursData?.getTours?.list || [];
		if (!tours.length) return;

		let mounted = true;

		const loadReviews = async () => {
			const results = await Promise.allSettled(
				tours.slice(0, 6).map(async (tour) => {
					const { data } = await client.query({
						query: GET_REVIEWS,
						fetchPolicy: 'network-only',
						variables: {
							input: {
								page: 1,
								limit: 3,
								tourId: tour._id,
							},
						},
					});

					const reviews: Review[] = data?.getReviews?.list || [];
					return reviews.map((review) => ({ ...review, tour }));
				}),
			);

			const nextTestimonials = results
				.flatMap((result) => (result.status === 'fulfilled' ? result.value : []))
				.filter((review) => review.reviewContent && review.memberData)
				.slice(0, 3);

			if (mounted) setTestimonials(nextTestimonials);
		};

		loadReviews().catch((error) => {
			console.log('ERROR loadTestimonials:', error.message);
		});

		return () => {
			mounted = false;
		};
	}, [client, toursData]);

	const averageRating = useMemo(() => {
		if (!testimonials.length) return '0.0';
		const average = testimonials.reduce((sum, item) => sum + (item.reviewRating || 0), 0) / testimonials.length;
		return average.toFixed(1);
	}, [testimonials]);

	const hasTestimonials = testimonials.length > 0;

	const orderedTestimonials = testimonials.length === 1
		? testimonials
		: [testimonials[1] || testimonials[0], testimonials[0], testimonials[2] || testimonials[1] || testimonials[0]];

	return (
		<Stack className="testimonials">
			<Stack className="container">
				<Box component="div" className="testimonials__heading">
					<span>Testimonials</span>
					<Box component="div" className="testimonials__divider">
						<i />
					</Box>
					<h2>What Travelers Say About Ventura</h2>
					<p>Real stories from real travelers who explored the world with Ventura.</p>
				</Box>

				{hasTestimonials ? (
					<>
						<Stack className="testimonials__cards">
							{orderedTestimonials.map((testimonial, index) => (
								<TestimonialCard testimonial={testimonial} featured={index === 1} key={`${testimonial._id}-${index}`} />
							))}
						</Stack>

						<Stack className="testimonials__controls">
							<button type="button" aria-label="Previous testimonial">
								<ArrowBackIcon />
							</button>
							<Box component="span" className="active" />
							<Box component="span" />
							<Box component="span" />
							<button type="button" aria-label="Next testimonial">
								<ArrowForwardIcon />
							</button>
						</Stack>
					</>
				) : (
					<Stack className="testimonials__empty">
						<strong>No Reviews yet</strong>
					</Stack>
				)}

				<Stack className="testimonials__stats">
					<Box component="div" className="testimonials__stat">
						<GroupsOutlinedIcon />
						<span>
							<strong>{testimonials.length}+</strong>
							<small>Traveler Reviews</small>
						</span>
					</Box>
					<Box component="div" className="testimonials__stat">
						<LanguageOutlinedIcon />
						<span>
							<strong>{new Set(testimonials.map((item) => item.tour?.tourDestination).filter(Boolean)).size}+</strong>
							<small>Destinations</small>
						</span>
					</Box>
					<Box component="div" className="testimonials__stat">
						<StarOutlineIcon />
						<span>
							<strong>{averageRating}</strong>
							<small>Average Rating</small>
						</span>
					</Box>
					<Box component="div" className="testimonials__stat">
						<FavoriteBorderIcon />
						<span>
							<strong>{new Set(testimonials.map((item) => item.memberId)).size}</strong>
							<small>Real Travelers</small>
						</span>
					</Box>
				</Stack>
			</Stack>
		</Stack>
	);
};

export default Testimonials;
