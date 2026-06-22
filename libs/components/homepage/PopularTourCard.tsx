import React from 'react';
import { Stack, Box } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { Tour } from '../../types/tour/tour';
import { REACT_APP_API_URL } from '../../config';
import { useRouter } from 'next/router';
import { useMutation, useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import StarIcon from '@mui/icons-material/Star';
import { CREATE_BOOKING } from '../../../apollo/user/mutation';
import { Message } from '../../enums/common.enum';
import { sweetMixinErrorAlert, sweetTopSmallSuccessAlert } from '../../sweetAlert';

interface TrendTourCardProps {
	tour: Tour;
	likeTourHandler: any;
}

const TrendTourCard = (props: TrendTourCardProps) => {
	const { tour, likeTourHandler } = props;
	const router = useRouter();
	const user = useReactiveVar(userVar);
	const [createBooking, { loading: bookingLoading }] = useMutation(CREATE_BOOKING);
	const imageUrl = tour?.tourImages?.[0] ? `${REACT_APP_API_URL}/${tour.tourImages[0]}` : '/img/hero/hero1.jpg';
	const location = String(tour?.tourDestination || tour?.tourDestination || 'Istanbul, Turkey').replace(/_/g, ' ');
	const price = tour?.tourPrice ?? 0;
	const isLiked = tour?.meLiked && tour?.meLiked[0]?.myFavorite;
	const rating = tour?.tourRank ? Number(tour.tourRank).toFixed(1) : '4.9';
	const durationLabel = `${tour?.tourDuration || 1} ${Number(tour?.tourDuration || 1) > 1 ? 'Days' : 'Day'}`;
	const maxPeopleLabel = `Max ${tour?.tourMaxGuests || 1} People`;

	/** HANDLERS **/

	const pushDetailHandler = async (tourId: string) =>{
		console.log("tourId", tourId)
		await router.push({pathname: '/tours/detail', query: { id: tourId }})
	}

	const bookNowHandler = async (event: React.MouseEvent<HTMLButtonElement>) => {
		event.stopPropagation();

		try {
			if (!tour?._id) return;
			if (!user?._id) throw new Error(Message.NOT_AUTHENTICATED);

			const travelDate = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

			await createBooking({
				variables: {
					input: {
						tourId: tour._id,
						travelDate,
						guestCount: 1,
					},
				},
			});

			await sweetTopSmallSuccessAlert('Booking created', 1000);
		} catch (error: any) {
			console.log('ERROR BookNowHandler:', error.message);
			sweetMixinErrorAlert(error.message).then();
		}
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
					<FavoriteIcon style={{ color: isLiked ? '#ef4444' : undefined }} />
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
						<button className={'details-btn'} onClick={bookNowHandler} disabled={bookingLoading}>
							<span>{bookingLoading ? 'Booking...' : 'Book Now'}</span>
							<ArrowForwardIcon />
						</button>
					</div>
				</div>
			</Box>
		</Stack>
	);
};

export default TrendTourCard;
