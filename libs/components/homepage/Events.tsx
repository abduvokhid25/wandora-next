import React from 'react';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import GroupIcon from '@mui/icons-material/Group';
import StarIcon from '@mui/icons-material/Star';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import StarBorderIcon from '@mui/icons-material/StarBorder';

type BadgeType = 'Popular' | 'Trending' | 'Limited Seats' | 'Best Seller';

interface EventData {
	eventTitle: string;
	dateRange: string;
	imageSrc: string;
	badge: BadgeType;
	location: string;
	description: string;
	duration: string;
	groupSize: string;
	rating: string;
	price: string;
}

const badgeConfig: Record<BadgeType, { icon: React.ReactNode; cls: string }> = {
	'Popular':      { icon: <StarBorderIcon />,          cls: 'popular' },
	'Trending':     { icon: <WhatshotIcon />,            cls: 'trending' },
	'Limited Seats':{ icon: <ConfirmationNumberIcon />,  cls: 'limited' },
	'Best Seller':  { icon: <EmojiEventsIcon />,         cls: 'bestseller' },
};

const eventsData: EventData[] = [
	{
		eventTitle: 'Japan Sakura Festival',
		dateRange: '20 Mar – 05 Apr\n2025',
		imageSrc: '/img/hero/sakura_festival.jpg',
		badge: 'Popular',
		location: 'Tokyo, Kyoto, Japan',
		description: 'Experience the breathtaking cherry blossoms and traditional Japanese culture.',
		duration: '7 Days',
		groupSize: '12+ People',
		rating: '4.9',
		price: '$1,299',
	},
	{
		eventTitle: 'Venice Carnival',
		dateRange: '14 Feb – 04 Mar\n2025',
		imageSrc: '/img/hero/venice_festival.jpg',
		badge: 'Trending',
		location: 'Venice, Italy',
		description: "Be part of the world's most elegant carnival with masks, parades and parties.",
		duration: '5 Days',
		groupSize: '10+ People',
		rating: '4.8',
		price: '$999',
	},
	{
		eventTitle: 'Dubai Shopping Festival',
		dateRange: '26 Dec – 12 Jan\n2025',
		imageSrc: '/img/hero/dubai_festival.jpg',
		badge: 'Limited Seats',
		location: 'Dubai, UAE',
		description: 'Enjoy amazing shopping deals, concerts and entertainment events.',
		duration: '6 Days',
		groupSize: '15+ People',
		rating: '4.9',
		price: '$899',
	},
	{
		eventTitle: 'Rio Carnival Parade',
		dateRange: '20 Sep – 06 Oct\n2025',
		imageSrc: '/img/hero/rio_festival.jpg',
		badge: 'Best Seller',
		location: 'Rio de Janeiro, Brazil',
		description: "Experience the world's greatest carnival with samba, parades and vibrant energy.",
		duration: '7 Days',
		groupSize: '20+ People',
		rating: '4.7',
		price: '$799',
	},
];

const EventCard = ({ event }: { event: EventData }) => {
	const badge = badgeConfig[event.badge];
	const [dateTop, dateYear] = event.dateRange.split('\n');

	return (
		<div className="event-card">
			<div className="event-card__image" style={{ backgroundImage: `url(${event.imageSrc})` }}>
				<span className={`event-card__badge event-card__badge--${badge.cls}`}>
					{badge.icon}
					{event.badge}
				</span>
				<div className="event-card__date-range">
					<span>{dateTop}</span>
					<span>{dateYear}</span>
				</div>
				<button className="event-card__like" type="button" aria-label="Save event">
					<FavoriteBorderIcon />
				</button>
			</div>

			<div className="event-card__body">
				<h3 className="event-card__title">{event.eventTitle}</h3>
				<div className="event-card__location">
					<LocationOnIcon />
					<span>{event.location}</span>
				</div>
				<p className="event-card__desc">{event.description}</p>
				<div className="event-card__meta">
					<span>
						<CalendarTodayIcon />
						{event.duration}
					</span>
					<span>
						<GroupIcon />
						{event.groupSize}
					</span>
					<span>
						<StarIcon />
						{event.rating} Rating
					</span>
				</div>
			</div>

			<div className="event-card__footer">
				<div className="event-card__price">
					<small>From</small>
					<strong>{event.price}</strong>
				</div>
				<button className="event-card__btn" type="button">
					View Details
					<ArrowForwardIcon />
				</button>
			</div>
		</div>
	);
};

const Events = () => {
	return (
		<div className="events">
			<div className="container">
				<div className="events__header">
					<div className="events__intro">
						<span className="events__eyebrow">
							<CalendarTodayIcon />
							Upcoming Events
						</span>
						<h2>Events Around the World</h2>
						<p>
							Join unique festivals and events across the globe.
							<br />
							Book early and be a part of something extraordinary.
						</p>
					</div>

					<div className="events__controls">
						<button className="events__view-all" type="button">
							View All Events
							<ArrowForwardIcon />
						</button>
						<div className="events__arrows">
							<button className="events__arrow" type="button" aria-label="Previous">
								<ArrowBackIcon />
							</button>
							<button className="events__arrow events__arrow--active" type="button" aria-label="Next">
								<ArrowForwardIcon />
							</button>
						</div>
					</div>
				</div>

				<div className="card-wrapper">
					{eventsData.map((event) => (
						<EventCard event={event} key={event.eventTitle} />
					))}
				</div>
			</div>
		</div>
	);
};

export default Events;
