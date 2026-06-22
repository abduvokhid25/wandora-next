import React from 'react';
import { Box, Stack } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import LocalFloristIcon from '@mui/icons-material/LocalFlorist';
import TheaterComedyIcon from '@mui/icons-material/TheaterComedy';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import CelebrationIcon from '@mui/icons-material/Celebration';

interface EventData {
	eventTitle: string;
	eventDate: string;
	imageSrc: string;
	accent: string;
	icon: React.ReactNode;
}

const eventsData: EventData[] = [
	{
		eventTitle: 'Japan Sakura Festival',
		eventDate: 'Mar 24, 2026',
		imageSrc: '/img/hero/sakura_festival.jpg',
		accent: '#ff4f8a',
		icon: <LocalFloristIcon />,
	},
	{
		eventTitle: 'Venice Carnival',
		eventDate: 'Apr 18, 2026',
		imageSrc: '/img/hero/venice_festival.jpg',
		accent: '#8f6df8',
		icon: <TheaterComedyIcon />,
	},
	{
		eventTitle: 'Dubai Shopping Festival',
		eventDate: 'Jul 02, 2026',
		imageSrc: '/img/hero/dubai_festival.jpg',
		accent: '#1d8ee8',
		icon: <ShoppingBagIcon />,
	},
	{
		eventTitle: 'Rio Carnival Parade',
		eventDate: 'Sep 20, 2026',
		imageSrc: '/img/hero/rio_festival.jpg',
		accent: '#f0a51a',
		icon: <CelebrationIcon />,
	},
];

const EventCard = ({ event }: { event: EventData }) => {
	return (
		<Stack className="event-card">
			<Box
				component="div"
				className="event-card__image"
				style={{
					backgroundImage: `url(${event.imageSrc})`,
				}}
			/>
			<Box component="div" className="event-card__body">
				<Box component="div" className="event-card__icon" style={{ color: event.accent }}>
					{event.icon}
				</Box>
				<h3>{event.eventTitle}</h3>
				<Box component="span" className="event-card__line" style={{ backgroundColor: event.accent }} />
				<Box component="div" className="event-card__date" style={{ color: event.accent }}>
					<CalendarMonthIcon />
					<span>{event.eventDate}</span>
				</Box>
			</Box>
		</Stack>
	);
};

const Events = () => {
	return (
		<Stack className="events">
			<Stack className="container">
				<Stack className="events__header">
					<Box component="div" className="events__intro">
						<Box component="span" className="events__eyebrow">
							<AutoAwesomeIcon />
							Upcoming Events
						</Box>
						<h2>Upcoming Events</h2>
						<p>
							Exciting festivals and events around the world.
							<br />
							Plan your trip around unforgettable experiences.
						</p>
					</Box>
					<button className="events__view-all" type="button">
						View All Events
						<ArrowForwardIcon />
					</button>
				</Stack>
				<Stack className="card-wrapper">
					{eventsData.map((event: EventData) => (
						<EventCard event={event} key={event.eventTitle} />
					))}
				</Stack>
			</Stack>
		</Stack>
	);
};

export default Events;
