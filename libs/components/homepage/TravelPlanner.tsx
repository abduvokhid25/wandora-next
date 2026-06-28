import React from 'react';
import Link from 'next/link';
import { Box, Stack } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import WandIcon from '@mui/icons-material/AutoFixHigh';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import LuggageOutlinedIcon from '@mui/icons-material/LuggageOutlined';
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';

interface PlannerFeature {
	icon: React.ReactNode;
	title: string;
	description: string;
}

interface PlannerStat {
	icon: React.ReactNode;
	value: string;
	label: string;
}

const plannerFeatures: PlannerFeature[] = [
	{
		icon: <WandIcon />,
		title: 'AI-Powered Itineraries',
		description: 'Smart plans tailored just for you',
	},
	{
		icon: <LocationOnOutlinedIcon />,
		title: 'Handpicked Experiences',
		description: 'The best stays, tours & activities',
	},
	{
		icon: <LocalOfferOutlinedIcon />,
		title: 'Best Price Guarantee',
		description: 'Get the most value for your money',
	},
	{
		icon: <SupportAgentOutlinedIcon />,
		title: '24/7 Travel Support',
		description: 'We are here for you, anytime, anywhere',
	},
];

const plannerStats: PlannerStat[] = [
	{
		icon: <GroupsOutlinedIcon />,
		value: '50K+',
		label: 'Happy Travelers',
	},
	{
		icon: <LuggageOutlinedIcon />,
		value: '120+',
		label: 'Countries Covered',
	},
	{
		icon: <StarBorderRoundedIcon />,
		value: '4.9/5',
		label: 'Customer Rating',
	},
	{
		icon: <VerifiedUserOutlinedIcon />,
		value: '100%',
		label: 'Safe & Secure',
	},
];

const TravelPlanner = () => {
	return (
		<Stack component={'section'} className={'travel-planner'}>
			<Box component={'div'} className={'travel-planner__shell'}>
				<Box component={'div'} className={'travel-planner__hero'}>
					<Box component={'div'} className={'travel-planner__content'}>
						<Box component={'div'} className={'travel-planner__label'}>
							<AutoAwesomeIcon />
							<span>AI Travel Planner</span>
						</Box>

						<h2>
							Ready for your
							<br />
							<span>next adventure?</span>
						</h2>

						<p className={'travel-planner__copy'}>
							Let our AI travel planner craft your perfect journey in seconds. Personalized, smart, and
							unforgettable.
						</p>

						<Box component={'div'} className={'travel-planner__features'}>
							{plannerFeatures.map((feature) => (
								<Box component={'div'} className={'travel-planner__feature'} key={feature.title}>
									<Box component={'div'} className={'travel-planner__feature-icon'}>
										{feature.icon}
									</Box>
									<strong>{feature.title}</strong>
									<span>{feature.description}</span>
								</Box>
							))}
						</Box>

						<Box component={'div'} className={'travel-planner__cta-row'}>
							<Link href={'/planner'} className={'travel-planner__cta'}>
								<span>Start Planning with AI</span>
								<ArrowForwardIcon />
							</Link>
							<Box component={'div'} className={'travel-planner__social'}>
								<Box component={'div'} className={'travel-planner__avatars'}>
									<span>A</span>
									<span>M</span>
									<span>S</span>
									<span>J</span>
								</Box>
								<Box component={'div'} className={'travel-planner__happy'}>
									<strong>12K+</strong>
									<span>Happy travelers planned their dream trips</span>
								</Box>
							</Box>
						</Box>
					</Box>

					<Box component={'div'} className={'travel-planner__visual'}>
						<Box component={'div'} className={'planner-floating-card dream-trip'}>
							<strong>Your Dream Trip</strong>
							<Box component={'div'} className={'dream-trip__body'}>
								<img src={'/img/hero/ChatGPT Image Jun 15, 2026, 01_59_14 AM.png'} alt={''} />
								<span>
									<b>7 Days in Switzerland</b>
									<small>Zurich • Interlaken • Lucerne</small>
								</span>
							</Box>
						</Box>
						<Box component={'div'} className={'planner-floating-card itinerary-card'}>
							<strong>AI Itinerary</strong>
							<span>Day-by-day plan</span>
							<Box component={'div'} className={'itinerary-card__steps'}>
								{[1, 2, 3, 4, 5, 6, 7].map((day) => (
									<i key={day}>{day}</i>
								))}
							</Box>
						</Box>
						<Box component={'div'} className={'planner-floating-card price-card'}>
							<strong>Estimated Price</strong>
							<span>From</span>
							<Box component={'div'} className={'price-card__bottom'}>
								<b>$899</b>
								<em>
									<CheckRoundedIcon />
									Best Price
								</em>
							</Box>
						</Box>
					</Box>

					<Box component={'div'} className={'travel-planner__stats'}>
						{plannerStats.map((stat) => (
							<Box component={'div'} className={'travel-planner__stat'} key={stat.label}>
								<Box component={'div'} className={'travel-planner__stat-icon'}>
									{stat.icon}
								</Box>
								<span>
									<strong>{stat.value}</strong>
									<small>{stat.label}</small>
								</span>
							</Box>
						))}
					</Box>
				</Box>

				<Box component={'div'} className={'travel-planner__partners'}>
					<span>Trusted by leading partners</span>
					<strong>Booking.com</strong>
					<strong>Expedia</strong>
					<strong>Tripadvisor</strong>
					<strong>Skyscanner</strong>
					<strong>airbnb</strong>
					<strong>VISA</strong>
					<strong>mastercard</strong>
				</Box>
			</Box>
		</Stack>
	);
};

export default TravelPlanner;
