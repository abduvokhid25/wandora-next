import React from 'react';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import StyleOutlinedIcon from '@mui/icons-material/StyleOutlined';
import { Tour } from '../../../types/tour/tour';
import { formatterStr } from '../../../utils';
import { formatEnumLabel } from './tourDetail.utils';

interface TourQuickInfoProps {
	tour: Tour;
	rating: string;
	reviewCount: number;
}

const TourQuickInfo = ({ tour, rating, reviewCount }: TourQuickInfoProps) => {
	const items = [
		{ icon: <CalendarMonthOutlinedIcon />, label: 'Duration', value: `${tour.tourDuration || 5} Days / ${Math.max((tour.tourDuration || 5) - 1, 1)} Nights` },
		{ icon: <GroupsOutlinedIcon />, label: 'Max Guests', value: `${tour.tourMaxGuests || 12} People` },
		{ icon: <LocalOfferOutlinedIcon />, label: 'Price From', value: `$${formatterStr(tour.tourPrice)} / person` },
		{ icon: <StyleOutlinedIcon />, label: 'Tour Type', value: formatEnumLabel(tour.tourType) || 'Cultural Tour' },
		{ icon: <StarBorderRoundedIcon />, label: 'Rating', value: `${rating} (${reviewCount})` },
	];

	return (
		<section className="tour-quick-info">
			{items.map((item) => (
				<div className="tour-quick-info__item" key={item.label}>
					{item.icon}
					<span>
						<small>{item.label}</small>
						<strong>{item.value}</strong>
					</span>
				</div>
			))}
		</section>
	);
};

export default TourQuickInfo;
