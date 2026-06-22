import React from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import AttachMoneyRoundedIcon from '@mui/icons-material/AttachMoneyRounded';

interface SearchField {
	label: string;
	value: string;
	icon: React.ReactNode;
}

const searchFields: SearchField[] = [
	{ label: 'Destination', value: 'Where to?', icon: <LocationOnOutlinedIcon /> },
	{ label: 'Duration', value: 'Select days', icon: <CalendarMonthOutlinedIcon /> },
	{ label: 'Price Range', value: '$0 - $10,000', icon: <AttachMoneyRoundedIcon /> },
	{ label: 'Guests', value: '1 Person', icon: <PeopleAltOutlinedIcon /> },
];

const SearchPanel = () => {
	const router = useRouter();

	const searchTours = async () => {
		const query = {
			page: 1,
			limit: 9,
			sort: 'createdAt',
			direction: 'DESC',
			search: {},
		};

		await router.push(`/tours?input=${JSON.stringify(query)}`);
	};

	return (
		<motion.div
			className="search-panel"
			initial={{ opacity: 0, y: 34 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.85, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
		>
			<div className="search-panel__fields">
				{searchFields.map((field) => (
					<button type="button" className="search-panel__field" key={field.label}>
						<span className="search-panel__icon">{field.icon}</span>
						<span className="search-panel__copy">
							<span className="search-panel__label">{field.label}</span>
							<span className="search-panel__value">{field.value}</span>
						</span>
						<KeyboardArrowDownRoundedIcon className="search-panel__chevron" />
					</button>
				))}
			</div>

			<button type="button" className="search-panel__button" onClick={searchTours}>
				<SearchRoundedIcon />
				<span>Search</span>
			</button>
		</motion.div>
	);
};

export default SearchPanel;
