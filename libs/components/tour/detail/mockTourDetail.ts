import { TourType } from '../../../enums/tour.enum';

export interface ItineraryStop {
	time: string;
	title: string;
	description: string;
}

export interface ItineraryDay {
	day: string;
	stops: ItineraryStop[];
	image: string;
}

export interface IncludedFallback {
	title: string;
	subtitle: string;
}

export interface TrustedTraveler {
	name: string;
	image: string;
}

export const fallbackGalleryImages = [
	'/img/destinations/istanbul.jpg',
	'/img/hero/ChatGPT Image Jun 18, 2026, 10_11_04 PM.png',
	'/img/hero/ChatGPT Image Jun 17, 2026, 10_53_06 PM.png',
	'/img/hero/ChatGPT Image Jun 15, 2026, 01_59_14 AM.png',
];

export const fallbackIncludes: IncludedFallback[] = [
	{ title: '4★ Hotel', subtitle: 'Accommodation' },
	{ title: 'Breakfast', subtitle: 'Daily' },
	{ title: 'Expert Guide', subtitle: 'Licensed' },
	{ title: 'Airport Transfer', subtitle: 'Round-trip' },
	{ title: 'Museum Tickets', subtitle: 'All Included' },
	{ title: '24/7 Support', subtitle: 'Assistance' },
];

export const fallbackItinerary: ItineraryDay[] = [
	{
		day: 'Day 1',
		image: '/img/destinations/istanbul.jpg',
		stops: [
			{ time: '09:00', title: 'Arrival in Istanbul', description: 'Meet your guide at the airport and transfer to hotel.' },
			{ time: '11:00', title: 'Hagia Sophia Visit', description: 'Explore the magnificent Hagia Sophia with a guided tour.' },
			{ time: '14:00', title: 'Lunch Break', description: 'Enjoy a traditional Turkish lunch.' },
			{ time: '16:00', title: 'Blue Mosque & Hippodrome', description: 'Visit the Blue Mosque and ancient Hippodrome.' },
			{ time: '18:00', title: 'Grand Bazaar', description: 'Free time for shopping and exploring.' },
		],
	},
	{
		day: 'Day 2',
		image: '/img/hero/ChatGPT Image Jun 17, 2026, 10_53_06 PM.png',
		stops: [
			{ time: '09:30', title: 'Topkapi Palace', description: 'Discover Ottoman history and palace courtyards.' },
			{ time: '12:30', title: 'Local Lunch', description: 'Taste regional classics near the old city.' },
			{ time: '15:00', title: 'Bosphorus Cruise', description: 'Sail between Europe and Asia with skyline views.' },
		],
	},
	{
		day: 'Day 3',
		image: '/img/hero/ChatGPT Image Jun 18, 2026, 10_11_04 PM.png',
		stops: [
			{ time: '10:00', title: 'Balat Walking Tour', description: 'Colorful streets, coffee stops, and local craft shops.' },
			{ time: '13:00', title: 'Food Market', description: 'Guided tasting through neighborhood favorites.' },
			{ time: '17:00', title: 'Sunset Viewpoint', description: 'End the day with a golden-hour panorama.' },
		],
	},
	{
		day: 'Day 4',
		image: '/img/hero/ChatGPT Image Jun 15, 2026, 01_59_14 AM.png',
		stops: [
			{ time: '09:00', title: 'Princes Islands', description: 'Relaxed island escape with scenic ferry ride.' },
			{ time: '14:00', title: 'Seaside Lunch', description: 'Fresh local dishes by the water.' },
			{ time: '18:30', title: 'Return to Istanbul', description: 'Evening at leisure.' },
		],
	},
	{
		day: 'Day 5',
		image: '/img/destinations/barcelona.jpg',
		stops: [
			{ time: '10:00', title: 'Private Shopping Time', description: 'Last-minute discoveries and souvenir stops.' },
			{ time: '13:00', title: 'Farewell Lunch', description: 'Premium farewell meal with your guide.' },
			{ time: '16:00', title: 'Airport Transfer', description: 'Comfortable transfer for departure.' },
		],
	},
];

export const fallbackHighlights = [
	'Top Istanbul landmarks',
	'Professional local guide',
	'Comfortable transport',
	'Handpicked 4★ hotels',
	'All entrance fees included',
];

export const trustedTravelers: TrustedTraveler[] = [
	{ name: 'Emma', image: '/img/profile/defaultUser.svg' },
	{ name: 'Daniel', image: '/img/profile/defaultUser.svg' },
	{ name: 'Aisha', image: '/img/profile/defaultUser.svg' },
];

export const fallbackSimilarTour = {
	tourType: TourType.CULTURAL,
	tourDuration: 3,
	tourMaxGuests: 12,
	tourRank: 4.8,
	tourComments: 84,
};
