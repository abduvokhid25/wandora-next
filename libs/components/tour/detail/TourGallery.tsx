import React from 'react';
import { motion } from 'framer-motion';
import LocalFireDepartmentRoundedIcon from '@mui/icons-material/LocalFireDepartmentRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';

interface TourGalleryProps {
	images: string[];
	badge: string;
	rating: string;
	reviewCount: number;
}

const TourGallery = ({ images, badge, rating, reviewCount }: TourGalleryProps) => {
	const galleryImages = images.slice(0, 4);

	return (
		<motion.section
			className="tour-gallery"
			initial={{ opacity: 0, y: 26 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
		>
			<div className="tour-gallery__main">
				<img src={galleryImages[0]} alt="Tour main" />
				<div className="tour-gallery__badge">
					<LocalFireDepartmentRoundedIcon />
					<span>{badge}</span>
				</div>
				<div className="tour-gallery__rating">
					<StarRoundedIcon />
					<span>
						{rating} ({reviewCount} reviews)
					</span>
				</div>
			</div>
			<div className="tour-gallery__side">
				{galleryImages.slice(1, 4).map((image, index) => (
					<div className="tour-gallery__thumb" key={`${image}-${index}`}>
						<img src={image} alt={`Tour gallery ${index + 2}`} />
						{index === 2 && (
							<div className="tour-gallery__photos">
								<AddRoundedIcon />
								<span>{Math.max(images.length, 12)} Photos</span>
							</div>
						)}
					</div>
				))}
			</div>
		</motion.section>
	);
};

export default TourGallery;
