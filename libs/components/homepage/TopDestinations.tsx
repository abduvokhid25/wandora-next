import React from 'react';
import { Stack } from '@mui/material';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import TopDestinationCard from './TopDestinationCard';

const destinations = [
	{
		_id: '1',
		name: 'Istanbul',
		country: 'Turkey',
		tours: 32,
		rating: 4.8,
		price: 499,
		image: '/img/hero/instanbul.jpg',
	},
	{
		_id: '2',
		name: 'Tokyo',
		country: 'Japan',
		tours: 24,
		rating: 4.9,
		price: 699,
		image: '/img/destinations/tokyo.jpg',
	},
	{
		_id: '3',
		name: 'Paris',
		country: 'France',
		tours: 15,
		rating: 4.7,
		price: 599,
		image: '/img/destinations/paris.jpg',
	},
	{
		_id: '4',
		name: 'Maldives',
		country: 'Indian Ocean',
		tours: 18,
		rating: 4.8,
		price: 899,
		image: '/img/destinations/maldiv2.jpg',
	},
];

const TopDestinations = () => {
	const device = useDeviceDetect();

	if (device === 'mobile') {
		return (
			<Stack className={'top-destinations'}>
				<Stack className={'container'}>
					<div className={'section-title'}>
						<span>Explore The World</span>
						<h2>Explore Top Destinations</h2>
						<p>Handpicked places for your next adventure</p>
						<div className={'title-divider'}><i /></div>
					</div>
					<div className={'destination-grid-mobile'}>
						{destinations.map((dest) => (
							<TopDestinationCard key={dest._id} destination={dest} />
						))}
					</div>
					<button className={'view-all-destinations'} type={'button'}>
						<span>View All Destinations</span>
						<span>→</span>
					</button>
				</Stack>
			</Stack>
		);
	}

	return (
		<Stack className={'top-destinations'}>
			<Stack className={'container'}>
				<div className={'section-title'}>
					<span>Explore The World</span>
					<h2>Explore Top Destinations</h2>
					<p>Handpicked places for your next adventure</p>
					<div className={'title-divider'}><i /></div>
				</div>

				<div className={'destination-grid'}>
					{/* Left: Big hero card spanning 2 rows */}
					<div className={'dest-slot card-1'}>
						<TopDestinationCard destination={destinations[0]} isHero />
					</div>
					{/* Top right: 2 equal small cards */}
					<div className={'dest-slot card-2'}>
						<TopDestinationCard destination={destinations[1]} />
					</div>
					<div className={'dest-slot card-3'}>
						<TopDestinationCard destination={destinations[2]} />
					</div>
					{/* Bottom right: 1 wide card spanning 2 columns */}
					<div className={'dest-slot card-4'}>
						<TopDestinationCard destination={destinations[3]} isHero />
					</div>
				</div>

				<button className={'view-all-destinations'} type={'button'}>
					<span>View All Destinations</span>
					<span>→</span>
				</button>
			</Stack>
		</Stack>
	);
};

export default TopDestinations;
