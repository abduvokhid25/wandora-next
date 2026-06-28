import React from 'react';
import { Stack, Box } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { Tour } from '../../types/tour/tour';
import { REACT_APP_API_URL } from '../../config';
import { useRouter } from 'next/router';
import { useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import StarIcon from '@mui/icons-material/Star';

interface TrendTourCardProps {
	tour: Tour;
	likeTourHandler: any;
}

const TrendTourCard = (props: TrendTourCardProps) => {
	const { tour, likeTourHandler } = props;
	const router = useRouter();
	const user = useReactiveVar(userVar);
	const imageUrl = tour?.tourImages?.[0] ? `${REACT_APP_API_URL}/${tour.tourImages[0]}` : '/img/hero/hero1.jpg';
	const location = String(tour?.tourDestination || tour?.tourDestination || 'Istanbul, Turkey').replace(/_/g, ' ');
	const price = tour?.tourPrice ?? 0;
	const isLiked = tour?.meLiked && tour?.meLiked[0]?.myFavorite;
	const rating = tour?.tourRating
		? Number(tour.tourRating).toFixed(1)
		: tour?.tourRank
		? Number(tour.tourRank).toFixed(1)
		: '0.0';
	const durationLabel = `${tour?.tourDuration || 1} ${Number(tour?.tourDuration || 1) > 1 ? 'Days' : 'Day'}`;
	const maxPeopleLabel = `Max ${tour?.tourMaxGuests || 1} People`;

	/** HANDLERS **/

	const pushDetailHandler = async (tourId: string) =>{
		console.log("tourId", tourId)
		await router.push({pathname: '/tours/detail', query: { id: tourId }})
	}

	const bookNowHandler = (event: React.MouseEvent<HTMLButtonElement>) => {
		event.stopPropagation();
		if (!tour?._id) return;
		router.push({ pathname: '/booking/[tourId]', query: { tourId: tour._id } });
	};

	return (
		<Stack className="trend-card-box popular-tour-card" key={tour._id}>
			<Box
				component={'div'}
				className={'card-img'}
				style={{ backgroundImage: `url(${imageUrl})` }}
				onClick={() => {pushDetailHandler(tour._id)}}
			>
				<div className={'tour-badge'}>
					<LocalFireDepartmentIcon />
					<span>Best Seller</span>
				</div>
				<button
					type="button"
					className={'rating-badge'}
					onClick={(event) => {
						event.stopPropagation();
						likeTourHandler(user, tour?._id);
					}}
					aria-label={'Like tour'}
				>
					<FavoriteIcon style={{ color: isLiked ? '#e8314a' : '#9aa0ae' }} />
				</button>
			</Box>
			<Box component={'div'} className={'info'}>
				<strong className={'title'} onClick={() => {pushDetailHandler(tour._id)}}>{tour.tourTitle}</strong>
				<p className={'location'}>
					<LocationOnIcon />
					<span>{location}</span>
				</p>
				<div className={'tour-meta'}>
					<span><CalendarMonthIcon /> {durationLabel}</span>
					<span><PeopleAltIcon /> {maxPeopleLabel}</span>
					<span><StarIcon /> {rating} Rating</span>
				</div>
				<div className={'bott'}>
					<div className={'price-box'}>
						<span>from</span>
						<strong>${price}</strong>
					</div>
					<div className={'tour-actions'}>
						<button className={'details-btn'} onClick={bookNowHandler}>
							<span>Book Now</span>
							<ArrowForwardIcon />
						</button>
					</div>
				</div>
			</Box>
		</Stack>
	);
};

export default TrendTourCard;
