import React from 'react';
import Link from 'next/link';
import { Box, IconButton, Stack, Typography } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import LocalFireDepartmentRoundedIcon from '@mui/icons-material/LocalFireDepartmentRounded';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import { useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import { REACT_APP_API_URL, topTourRank } from '../../config';
import { Tour } from '../../types/tour/tour';
import { formatterStr } from '../../utils';

interface TourCardType {
	tour?: Tour;
	likeTourHandler?: any;
	myFavorites?: boolean;
	recentlyVisited?: boolean;
}

const formatEnum = (value?: string) =>
	(value || '')
		.toLowerCase()
		.split('_')
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join(' ');

const getBadgeLabel = (tour: Tour) => {
	if (tour.tourRank > topTourRank) return 'Best Seller';
	if (tour.tourLikes > 10) return 'Trending';
	return 'Limited Spots';
};

const TourCard = ({ tour, likeTourHandler, myFavorites, recentlyVisited }: TourCardType) => {
	const user = useReactiveVar(userVar);
	if (!tour) return null;

	const imagePath = tour?.tourImages?.[0] ? `${REACT_APP_API_URL}/${tour.tourImages[0]}` : '/img/banner/tours.png';
	const isLiked = Boolean(myFavorites || tour?.meLiked?.[0]?.myFavorite);
	const rating = tour?.tourRating
		? Number(tour.tourRating).toFixed(1)
		: tour?.tourRank
		? Number(tour.tourRank).toFixed(1)
		: '0.0';

	return (
		<Stack className="card-config tour-listing-card">
			<div className="tour-listing-card__image">
				<Link
					href={{
						pathname: '/tours/detail',
						query: { id: tour?._id },
					}}
					aria-label={`View ${tour.tourTitle}`}
				>
					<img src={imagePath} alt={tour.tourTitle} />
				</Link>

				<Box component="div" className="tour-listing-card__badge">
					<LocalFireDepartmentRoundedIcon />
					<span>{getBadgeLabel(tour)}</span>
				</Box>

				{!recentlyVisited && (
					<IconButton
						className={`tour-listing-card__heart${isLiked ? ' is-active' : ''}`}
						onClick={() => likeTourHandler?.(user, tour?._id)}
						aria-label="Save tour"
					>
						{isLiked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
					</IconButton>
				)}

				<div className="tour-listing-card__destination-overlay">
					<PlaceOutlinedIcon />
					<span>{formatEnum(tour.tourDestination)}</span>
				</div>
			</div>

			<Stack className="tour-listing-card__body">
				<Link
					href={{
						pathname: '/tours/detail',
						query: { id: tour?._id },
					}}
					className="tour-listing-card__title"
				>
					{tour.tourTitle}
				</Link>

				<div className="tour-listing-card__meta">
					<span>
						<CalendarMonthOutlinedIcon />
						{tour.tourDuration} Days
					</span>
					<span>
						<GroupsOutlinedIcon />
						Max {tour.tourMaxGuests} People
					</span>
				</div>

				<div className="tour-listing-card__footer">
					<div className="tour-listing-card__rating">
						<StarRoundedIcon />
						<span>{rating}</span>
					</div>
					<div className="tour-listing-card__views">
						<VisibilityOutlinedIcon />
						<span>{formatterStr(tour.tourViews ?? 0)}</span>
					</div>
					<div className="tour-listing-card__price">
						<span>From</span>
						<strong>${formatterStr(tour.tourPrice)}</strong>
					</div>
				</div>

				<Link
					href={{
						pathname: '/booking/[tourId]',
						query: { tourId: tour?._id },
					}}
					className="tour-listing-card__button"
				>
					<Typography>Book Now</Typography>
					<ArrowForwardRoundedIcon />
				</Link>
			</Stack>
		</Stack>
	);
};

export default TourCard;
