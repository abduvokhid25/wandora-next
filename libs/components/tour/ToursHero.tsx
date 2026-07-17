import React, { KeyboardEvent, useEffect, useState } from 'react';
import { Button, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';

interface ToursHeroProps {
	searchText?: string;
	onSearch: (value: string) => void;
}

const ToursHero = ({ searchText = '', onSearch }: ToursHeroProps) => {
	const [keyword, setKeyword] = useState(searchText);

	useEffect(() => {
		setKeyword(searchText || '');
	}, [searchText]);

	const submitSearch = () => onSearch(keyword.trim());

	const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		if (event.key === 'Enter') submitSearch();
	};

	return (
		<section className="tours-hero">
			<div className="tours-hero__bg" />
			<div className="tours-hero__overlay" />
			<Stack className="container tours-hero__inner">
				<motion.div
					className="tours-hero__content"
					initial={{ opacity: 0, y: 28 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
				>
					<span className="tours-hero__eyebrow">Premium journeys</span>
					<h1>Explore Tours</h1>
					<p>Handpicked journeys designed for unforgettable experiences</p>
				</motion.div>

				<motion.div
					className="tours-hero__search"
					initial={{ opacity: 0, y: 22 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
				>
					<div className="tours-hero__search-field tours-hero__search-field--wide">
						<PlaceOutlinedIcon />
						<input
							value={keyword}
							onChange={(event) => setKeyword(event.target.value)}
							onKeyDown={handleKeyDown}
							placeholder="Search destination or tour"
						/>
					</div>
					<div className="tours-hero__search-field">
						<CalendarMonthOutlinedIcon />
						<span>Select dates</span>
					</div>
					<div className="tours-hero__search-field">
						<PersonOutlineOutlinedIcon />
						<span>Guests</span>
					</div>
					<Button className="tours-hero__search-button" onClick={submitSearch} aria-label="Search tours">
						<SearchRoundedIcon />
					</Button>
				</motion.div>
			</Stack>
		</section>
	);
};

export default ToursHero;
