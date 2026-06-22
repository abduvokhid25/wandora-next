import React, { useState } from 'react';
import { Button } from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { fallbackItinerary } from './mockTourDetail';

const TourItinerary = () => {
	const [activeDay, setActiveDay] = useState(0);
	const currentDay = fallbackItinerary[activeDay] || fallbackItinerary[0];

	return (
		<section className="tour-section tour-itinerary">
			<div className="tour-section__title">
				<h2>Itinerary</h2>
				<span />
			</div>
			<div className="tour-itinerary__tabs">
				{fallbackItinerary.map((item, index) => (
					<button
						type="button"
						key={item.day}
						className={activeDay === index ? 'is-active' : ''}
						onClick={() => setActiveDay(index)}
					>
						{item.day}
					</button>
				))}
			</div>
			<div className="tour-itinerary__body">
				<div className="tour-itinerary__timeline">
					{currentDay.stops.map((stop) => (
						<div className="tour-itinerary__stop" key={`${currentDay.day}-${stop.time}`}>
							<time>{stop.time}</time>
							<i />
							<span>
								<strong>{stop.title}</strong>
								<small>{stop.description}</small>
							</span>
						</div>
					))}
				</div>
				<div className="tour-itinerary__image">
					<img src={currentDay.image} alt={currentDay.day} />
				</div>
			</div>
			<Button className="tour-itinerary__button" endIcon={<ArrowForwardRoundedIcon />}>
				View full itinerary
			</Button>
		</section>
	);
};

export default TourItinerary;
