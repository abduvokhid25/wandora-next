import React from 'react';
import { IconButton } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import IosShareRoundedIcon from '@mui/icons-material/IosShareRounded';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import { Tour } from '../../../types/tour/tour';
import { formatEnumLabel } from './tourDetail.utils';

interface TourOverviewProps {
	tour: Tour;
	isLiked: boolean;
	onLike: () => void;
}

const TourOverview = ({ tour, isLiked, onLike }: TourOverviewProps) => {
	return (
		<section className="tour-overview">
			<div>
				<h1>{tour.tourTitle}</h1>
				<p>
					<PlaceOutlinedIcon />
					<span>{formatEnumLabel(tour.tourDestination)}</span>
				</p>
			</div>
			<div className="tour-overview__actions">
				<IconButton aria-label="Share tour">
					<IosShareRoundedIcon />
				</IconButton>
				<IconButton className={isLiked ? 'is-active' : ''} onClick={onLike} aria-label="Save tour">
					{isLiked ? <FavoriteIcon /> : <FavoriteBorderRoundedIcon />}
				</IconButton>
			</div>
		</section>
	);
};

export default TourOverview;
