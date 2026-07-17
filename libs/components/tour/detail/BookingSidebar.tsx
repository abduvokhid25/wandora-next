import React, { useMemo, useState } from 'react';
import { Button } from '@mui/material';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import RemoveRoundedIcon from '@mui/icons-material/RemoveRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { useReactiveVar } from '@apollo/client';
import { useRouter } from 'next/router';
import { Tour } from '../../../types/tour/tour';
import { formatterStr } from '../../../utils';
import { userVar } from '../../../../apollo/store';
import { sweetMixinErrorAlert } from '../../../sweetAlert';
import { Messages } from '../../../config';

interface BookingSidebarProps {
	tour: Tour;
	rating: string;
	reviewCount: number;
	isLiked: boolean;
	onLike: () => void;
}

const todayValue = () => new Date().toISOString().split('T')[0];

const BookingSidebar = ({ tour, rating, reviewCount, isLiked, onLike }: BookingSidebarProps) => {
	const user = useReactiveVar(userVar);
	const router = useRouter();
	const [guests, setGuests] = useState(2);
	const [travelDate, setTravelDate] = useState('');

	const maxGuests = tour.tourMaxGuests || 20;
	const pricePerPerson = tour.tourPrice || 0;

	const { subtotal, serviceFee, taxes, total } = useMemo(() => {
		const subtotal = pricePerPerson * guests;
		const serviceFee = Math.round(subtotal * 0.05);
		const taxes = Math.round(subtotal * 0.03);
		return { subtotal, serviceFee, taxes, total: subtotal + serviceFee + taxes };
	}, [pricePerPerson, guests]);

	const handleBookNow = () => {
		if (!user._id) {
			sweetMixinErrorAlert(Messages.error2).then();
			return;
		}
		router.push(`/booking/${tour._id}?date=${travelDate}&guests=${guests}`);
	};

	return (
		<div className="booking-sidebar">
				<aside className="booking-card">
					<div className="booking-card__price">
						<span>From</span>
						<strong>${formatterStr(pricePerPerson)}</strong>
						<small>/ person</small>
					</div>

					<label>Travel date</label>
					<div className="booking-card__field booking-card__field--date">
						<CalendarMonthOutlinedIcon />
						<input
							type="date"
							min={todayValue()}
							value={travelDate}
							onChange={(e) => setTravelDate(e.target.value)}
							placeholder="Select date"
						/>
					</div>

					<label>Guests</label>
					<div className="booking-card__guests">
						<GroupsOutlinedIcon />
						<span>{guests} {guests === 1 ? 'Adult' : 'Adults'}</span>
						<div className="booking-card__guests-counter">
							<button
								type="button"
								onClick={() => setGuests((g) => Math.max(1, g - 1))}
								disabled={guests <= 1}
								aria-label="Decrease guests"
							>
								<RemoveRoundedIcon />
							</button>
							<span>{guests}</span>
							<button
								type="button"
								onClick={() => setGuests((g) => Math.min(maxGuests, g + 1))}
								disabled={guests >= maxGuests}
								aria-label="Increase guests"
							>
								<AddRoundedIcon />
							</button>
						</div>
					</div>

					<div className="booking-card__breakdown">
						<div>
							<span>${formatterStr(pricePerPerson)} × {guests} {guests === 1 ? 'person' : 'people'}</span>
							<span>${formatterStr(subtotal)}</span>
						</div>
						<div>
							<span>Service fee (5%)</span>
							<span>${formatterStr(serviceFee)}</span>
						</div>
						<div>
							<span>Taxes (3%)</span>
							<span>${formatterStr(taxes)}</span>
						</div>
					</div>

					<div className="booking-card__total">
						<span>Total</span>
						<strong>${formatterStr(total)}</strong>
					</div>

					<Button
						className="booking-card__book"
						onClick={handleBookNow}
						disabled={!travelDate}
					>
						{travelDate ? 'Book Now' : 'Select a date to book'}
					</Button>
					<Button
						className={`booking-card__save${isLiked ? ' is-active' : ''}`}
						onClick={onLike}
						startIcon={isLiked ? <FavoriteRoundedIcon /> : <FavoriteBorderRoundedIcon />}
					>
						{isLiked ? 'Saved' : 'Save this tour'}
					</Button>
					<p className="booking-card__note">
						<VerifiedOutlinedIcon />
						Free cancellation up to 7 days before travel
					</p>
				</aside>

				<aside className="tour-side-card tour-trusted-card">
					<h3>Trusted by thousands</h3>
					<div className="tour-trusted-card__avatars">
						<span>50K+</span>
					</div>
					<strong>{rating && rating !== '0.0' ? rating : '–'} average rating</strong>
					<div className="tour-trusted-card__stars">
						{[1, 2, 3, 4, 5].map((star) =>
							parseFloat(rating) >= star - 0.5 ? (
								<StarRoundedIcon key={star} />
							) : (
								<StarBorderRoundedIcon key={star} />
							),
						)}
					</div>
					<p>based on {reviewCount} verified reviews</p>
				</aside>
			</div>

	);
};

export default BookingSidebar;
