import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { Tour } from '../../../types/tour/tour';
import { REACT_APP_API_URL } from '../../../config';
import { formatterStr } from '../../../utils';
import { fallbackGalleryImages, fallbackSimilarTour } from './mockTourDetail';
import { getTourRating } from './tourDetail.utils';

interface SimilarToursProps {
	tours: Tour[];
}

const SimilarTours = ({ tours }: SimilarToursProps) => {
	if (!tours.length) return null;

	return (
		<motion.section
			className="tour-section similar-tours"
			initial={{ opacity: 0, y: 24 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
		>
			<div className="tour-section__title">
				<h2>You might also like</h2>
				<span />
			</div>
			<div className="similar-tours__grid">
				{tours.slice(0, 4).map((tour, index) => {
					const image = tour.tourImages?.[0] ? `${REACT_APP_API_URL}/${tour.tourImages[0]}` : fallbackGalleryImages[index % fallbackGalleryImages.length];
					const duration = tour.tourDuration || fallbackSimilarTour.tourDuration;
					return (
						<Link
							href={{
								pathname: '/tours/detail',
								query: { id: tour._id },
							}}
							className="similar-tour-card"
							key={tour._id}
						>
							<div className="similar-tour-card__image">
								<img src={image} alt={tour.tourTitle} />
							</div>
							<div className="similar-tour-card__body">
								<strong>{tour.tourTitle}</strong>
								<span>
									<CalendarMonthOutlinedIcon />
									{duration} Days / {Math.max(duration - 1, 1)} Nights
								</span>
								<div>
									<b>${formatterStr(tour.tourPrice)} / person</b>
									<small>
										<StarRoundedIcon />
										{getTourRating(tour)}
									</small>
								</div>
							</div>
						</Link>
					);
				})}
			</div>
		</motion.section>
	);
};

export default SimilarTours;
