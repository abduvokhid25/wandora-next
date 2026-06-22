import React from 'react';
import ApartmentRoundedIcon from '@mui/icons-material/ApartmentRounded';
import BrunchDiningRoundedIcon from '@mui/icons-material/BrunchDiningRounded';
import ConfirmationNumberRoundedIcon from '@mui/icons-material/ConfirmationNumberRounded';
import Groups2RoundedIcon from '@mui/icons-material/Groups2Rounded';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import AirportShuttleRoundedIcon from '@mui/icons-material/AirportShuttleRounded';
import { fallbackIncludes } from './mockTourDetail';

interface TourIncludedProps {
	includes?: string[];
}

const icons = [
	<ApartmentRoundedIcon />,
	<BrunchDiningRoundedIcon />,
	<Groups2RoundedIcon />,
	<AirportShuttleRoundedIcon />,
	<ConfirmationNumberRoundedIcon />,
	<SupportAgentRoundedIcon />,
];

const TourIncluded = ({ includes }: TourIncludedProps) => {
	const list = includes && includes.length ? includes.map((title) => ({ title, subtitle: 'Included' })) : fallbackIncludes;

	return (
		<section className="tour-section">
			<div className="tour-section__title">
				<h2>What’s included</h2>
				<span />
			</div>
			<div className="tour-included">
				{list.slice(0, 6).map((item, index) => (
					<div className="tour-included__card" key={`${item.title}-${index}`}>
						{icons[index] || <ConfirmationNumberRoundedIcon />}
						<strong>{item.title}</strong>
						<small>{item.subtitle}</small>
					</div>
				))}
			</div>
		</section>
	);
};

export default TourIncluded;
