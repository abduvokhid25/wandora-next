import React, { useMemo, useState } from 'react';
import { Button } from '@mui/material';
import { useRouter } from 'next/router';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { Tour } from '../../../types/tour/tour';
import { formatterStr } from '../../../utils';
import { trustedTravelers } from './mockTourDetail';

interface BookingSidebarProps {
	tour: Tour;
	rating: string;
	reviewCount: number;
	isLiked: boolean;
	onLike: () => void;
}

const BookingSidebar = ({ tour, rating, reviewCount, isLiked, onLike }: BookingSidebarProps) => {
	const router = useRouter();
	const [guests, setGuests] = useState(2);
	const total = useMemo(() => (tour.tourPrice || 0) * guests, [tour.tourPrice, guests]);

	return (
		<div className="booking-sidebar">
			<aside className="booking-card">
				<div className="booking-card__price">
					<span>From</span>
					<strong>${formatterStr(tour.tourPrice)}</strong>
					<small>/ person</small>
				</div>

				<label>Date</label>
				<button type="button" className="booking-card__field">
					<CalendarMonthOutlinedIcon />
					<span>May 20 – May 24, 2026</span>
				</button>

				<label>Guests</label>
				<button type="button" className="booking-card__field" onClick={() => setGuests((current) => (current >= 6 ? 1 : current + 1))}>
					<GroupsOutlinedIcon />
					<span>{guests} Adults</span>
					<KeyboardArrowDownRoundedIcon />
				</button>

				<div className="booking-card__total">
					<span>Total price</span>
					<strong>${formatterStr(total)}</strong>
				</div>

				<Button className="booking-card__book" onClick={() => router.push(`/booking/${tour._id}`)}>
					Book Now
				</Button>
				<Button className={`booking-card__save${isLiked ? ' is-active' : ''}`} onClick={onLike} startIcon={<FavoriteBorderRoundedIcon />}>
					Save this tour
				</Button>
				<p className="booking-card__note">
					<VerifiedOutlinedIcon />
					Free cancellation up to 7 days
				</p>
			</aside>

			<aside className="tour-side-card tour-trusted-card">
				<h3>Trusted by thousands</h3>
				<div className="tour-trusted-card__avatars">
					{trustedTravelers.map((traveler) => (
						<img src={traveler.image} alt={traveler.name} key={traveler.name} />
					))}
					<span>50K+</span>
				</div>
				<strong>{rating} average rating</strong>
				<div className="tour-trusted-card__stars">
					{[0, 1, 2, 3, 4].map((item) => (
						<StarRoundedIcon key={item} />
					))}
				</div>
				<p>based on {reviewCount || 2340} reviews</p>
			</aside>
		</div>
	);
};

export default BookingSidebar;
