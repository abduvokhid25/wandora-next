import React from 'react';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { fallbackHighlights } from './mockTourDetail';

const TourHighlightsCard = () => {
	return (
		<aside className="tour-side-card">
			<h3>Tour Highlights</h3>
			<ul>
				{fallbackHighlights.map((item) => (
					<li key={item}>
						<CheckRoundedIcon />
						<span>{item}</span>
					</li>
				))}
			</ul>
		</aside>
	);
};

export default TourHighlightsCard;
