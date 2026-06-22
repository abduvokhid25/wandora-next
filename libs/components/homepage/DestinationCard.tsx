import React from 'react';
import { motion } from 'framer-motion';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';

interface DestinationStat {
	icon: React.ReactNode;
	label: string;
}

const destinationStats: DestinationStat[] = [
	{ icon: <CalendarMonthRoundedIcon />, label: '128 Tours' },
	{ icon: <StarRoundedIcon />, label: '4.9 (2.4K Reviews)' },
	{ icon: <LocalOfferOutlinedIcon />, label: 'Starting from $599' },
];

const DestinationCard = () => {
	return (
		<motion.aside
			className="hero-destination-card"
			initial={{ opacity: 0, scale: 0.94, y: 22 }}
			animate={{ opacity: 1, scale: 1, y: 0 }}
			transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
		>
			<div className="hero-destination-card__eyebrow">
				<LocationOnRoundedIcon />
				<span>Maldives</span>
			</div>

			<h2>Maldives Islands</h2>

			<div className="hero-destination-card__stats">
				{destinationStats.map((item) => (
					<div className="hero-destination-card__stat" key={item.label}>
						<span>{item.icon}</span>
						<p>{item.label}</p>
					</div>
				))}
			</div>

			<p className="hero-destination-card__description">
				Crystal clear waters, luxury villas, and breathtaking sunsets.
			</p>

			<button type="button" className="hero-destination-card__button">
				<span>Explore Tours</span>
				<ArrowForwardRoundedIcon />
			</button>
		</motion.aside>
	);
};

export default DestinationCard;
