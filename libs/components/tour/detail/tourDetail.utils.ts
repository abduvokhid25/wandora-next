import { REACT_APP_API_URL } from '../../../config';
import { Tour } from '../../../types/tour/tour';
import { fallbackGalleryImages } from './mockTourDetail';

export const formatEnumLabel = (value?: string) =>
	(value || '')
		.toLowerCase()
		.split('_')
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join(' ');

export const getTourRating = (tour?: Tour | null) => {
	if (tour?.tourRating) return Number(tour.tourRating).toFixed(1);
	if (tour?.tourRank) return Number(tour.tourRank).toFixed(1);
	return '4.9';
};

export const getTourImages = (tour?: Tour | null) => {
	const tourImages = tour?.tourImages?.filter(Boolean).map((image) => `${REACT_APP_API_URL}/${image}`) || [];
	return tourImages.length ? tourImages : fallbackGalleryImages;
};

export const getBadgeLabel = (tour?: Tour | null) => {
	if ((tour?.tourRank || 0) >= 4.8) return 'Best Seller';
	if ((tour?.tourLikes || 0) > 10) return 'Popular';
	return 'Limited Spots';
};

export const clampText = (text?: string, fallback = '') => {
	const value = text?.trim();
	return value && value.length > 0 ? value : fallback;
};
