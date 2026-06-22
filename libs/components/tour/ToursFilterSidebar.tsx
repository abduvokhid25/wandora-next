import React, { useMemo, useState } from 'react';
import { Button, Checkbox, Drawer, IconButton, MenuItem, Select, Slider } from '@mui/material';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import RestartAltRoundedIcon from '@mui/icons-material/RestartAltRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { TourDestination, TourType } from '../../enums/tour.enum';
import { ToursInquiry } from '../../types/tour/tour.input';

interface ToursFilterSidebarProps {
	searchFilter: ToursInquiry;
	initialInput: ToursInquiry;
	isMobileOpen?: boolean;
	onCloseMobile?: () => void;
	setSearchFilter: (value: ToursInquiry) => void;
}

const destinationOptions = Object.values(TourDestination);
const typeOptions = Object.values(TourType);
const durationOptions = [
	{ label: '1 - 3 Days', range: { start: 1, end: 3 } },
	{ label: '4 - 7 Days', range: { start: 4, end: 7 } },
	{ label: '8 - 14 Days', range: { start: 8, end: 14 } },
	{ label: '15+ Days', range: { start: 15, end: 365 } },
];

const ratingOptions = [
	{ label: '4.5 & up', range: { start: 4.5, end: 5 } },
	{ label: '4.0 & up', range: { start: 4, end: 5 } },
	{ label: '3.5 & up', range: { start: 3.5, end: 5 } },
];

const guestOptions = [
	{ label: 'Any', value: 'any' },
	{ label: '1 - 4 Guests', value: '1-4', range: { start: 1, end: 4 } },
	{ label: '5 - 8 Guests', value: '5-8', range: { start: 5, end: 8 } },
	{ label: '9 - 12 Guests', value: '9-12', range: { start: 9, end: 12 } },
	{ label: '13+ Guests', value: '13-plus', range: { start: 13, end: 200 } },
];

const formatEnum = (value: string) =>
	value
		.toLowerCase()
		.split('_')
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join(' ');

const isSameRange = (source?: { start: number; end: number }, target?: { start: number; end: number }) =>
	Boolean(source && target && source.start === target.start && source.end === target.end);

const ToursFilterSidebar = ({
	searchFilter,
	initialInput,
	isMobileOpen = false,
	onCloseMobile,
	setSearchFilter,
}: ToursFilterSidebarProps) => {
	const router = useRouter();
	const [searchText, setSearchText] = useState(searchFilter?.search?.text || '');

	const selectedGuestValue = useMemo(() => {
		const guestsRange = searchFilter?.search?.guestsRange;
		if (!guestsRange) return 'any';
		const selected = guestOptions.find(
			(option) => option.range?.start === guestsRange.start && option.range?.end === guestsRange.end,
		);
		return selected?.value || 'any';
	}, [searchFilter?.search?.guestsRange]);

	const selectedDurationValue = useMemo(() => {
		const durationsRange = searchFilter?.search?.durationsRange;
		const selected = durationOptions.find((option) => isSameRange(option.range, durationsRange));
		return selected?.label || '';
	}, [searchFilter?.search?.durationsRange]);

	const selectedRatingValue = useMemo(() => {
		const ratingsRange = searchFilter?.search?.ratingsRange;
		const selected = ratingOptions.find((option) => isSameRange(option.range, ratingsRange));
		return selected?.label || '';
	}, [searchFilter?.search?.ratingsRange]);

	const pushFilter = async (nextFilter: ToursInquiry) => {
		setSearchFilter(nextFilter);
		await router.push(`/tours?input=${JSON.stringify(nextFilter)}`, `/tours?input=${JSON.stringify(nextFilter)}`, {
			scroll: false,
		});
	};

	const updateSearch = async (search: ToursInquiry['search']) => {
		await pushFilter({
			...searchFilter,
			page: 1,
			search,
		});
	};

	const toggleDestination = async (destination: TourDestination) => {
		const current = searchFilter?.search?.destinationList || [];
		const nextList = current.includes(destination)
			? current.filter((item) => item !== destination)
			: [...current, destination];
		const nextSearch = { ...searchFilter.search };
		if (nextList.length) nextSearch.destinationList = nextList;
		else delete nextSearch.destinationList;
		await updateSearch(nextSearch);
	};

	const toggleType = async (type: TourType) => {
		const current = searchFilter?.search?.typeList || [];
		const nextList = current.includes(type) ? current.filter((item) => item !== type) : [...current, type];
		const nextSearch = { ...searchFilter.search };
		if (nextList.length) nextSearch.typeList = nextList;
		else delete nextSearch.typeList;
		await updateSearch(nextSearch);
	};

	const changePriceRange = async (_event: Event | React.SyntheticEvent, value: number | number[]) => {
		if (!Array.isArray(value)) return;
		await updateSearch({
			...searchFilter.search,
			pricesRange: { start: value[0], end: value[1] },
		});
	};

	const changeGuests = async (value: string) => {
		const nextSearch = { ...searchFilter.search };
		const selected = guestOptions.find((item) => item.value === value);
		if (selected?.range) nextSearch.guestsRange = selected.range;
		else delete nextSearch.guestsRange;
		await updateSearch(nextSearch);
	};

	const changeDuration = async (label: string) => {
		const selected = durationOptions.find((item) => item.label === label);
		if (!selected) return;

		const nextSearch = { ...searchFilter.search };
		if (isSameRange(nextSearch.durationsRange, selected.range)) delete nextSearch.durationsRange;
		else nextSearch.durationsRange = selected.range;
		await updateSearch(nextSearch);
	};

	const changeRating = async (label: string) => {
		const selected = ratingOptions.find((item) => item.label === label);
		if (!selected) return;

		const nextSearch = { ...searchFilter.search };
		if (isSameRange(nextSearch.ratingsRange, selected.range)) delete nextSearch.ratingsRange;
		else nextSearch.ratingsRange = selected.range;
		await updateSearch(nextSearch);
	};

	const submitSearch = async () => {
		const nextSearch = { ...searchFilter.search };
		if (searchText.trim()) nextSearch.text = searchText.trim();
		else delete nextSearch.text;
		await updateSearch(nextSearch);
	};

	const clearFilters = async () => {
		setSearchText('');
		await pushFilter(initialInput);
	};

	const priceRange = searchFilter?.search?.pricesRange || { start: 0, end: 2000000 };

	const content = (
		<motion.aside
			className="tours-filter"
			initial={{ opacity: 0, x: -24 }}
			animate={{ opacity: 1, x: 0 }}
			transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
		>
			<div className="tours-filter__mobile-head">
				<strong>Filters</strong>
				<IconButton onClick={onCloseMobile} aria-label="Close filters">
					<CloseRoundedIcon />
				</IconButton>
			</div>

			<div className="tours-filter__header">
				<strong>Filters</strong>
				<Button onClick={clearFilters} startIcon={<RestartAltRoundedIcon />}>
					Reset
				</Button>
			</div>

			<div className="tours-filter__search">
				<SearchRoundedIcon />
				<input
					value={searchText}
					onChange={(event) => setSearchText(event.target.value)}
					onKeyDown={(event) => {
						if (event.key === 'Enter') submitSearch();
					}}
					placeholder="Search destination"
				/>
			</div>

			<div className="tours-filter__group">
				<h3>Destination</h3>
				{destinationOptions.map((destination) => (
					<label className="tours-filter__check" key={destination}>
						<Checkbox
							size="small"
							checked={(searchFilter?.search?.destinationList || []).includes(destination)}
							onChange={() => toggleDestination(destination)}
						/>
						<span>{formatEnum(destination)}</span>
					</label>
				))}
			</div>

			<div className="tours-filter__group">
				<h3>Duration</h3>
				{durationOptions.map((duration) => (
					<label className="tours-filter__check" key={duration.label}>
						<Checkbox
							size="small"
							checked={selectedDurationValue === duration.label}
							onChange={() => changeDuration(duration.label)}
						/>
						<span>{duration.label}</span>
					</label>
				))}
			</div>

			<div className="tours-filter__group">
				<h3>Price Range</h3>
				<Slider
					className="tours-filter__slider"
					value={[priceRange.start, priceRange.end]}
					min={0}
					max={2000000}
					step={50000}
					onChangeCommitted={changePriceRange}
				/>
				<div className="tours-filter__range">
					<span>${priceRange.start.toLocaleString()}</span>
					<span>${priceRange.end.toLocaleString()}+</span>
				</div>
			</div>

			<div className="tours-filter__group">
				<h3>Tour Type</h3>
				{typeOptions.map((type) => (
					<label className="tours-filter__check" key={type}>
						<Checkbox
							size="small"
							checked={(searchFilter?.search?.typeList || []).includes(type)}
							onChange={() => toggleType(type)}
						/>
						<span>{formatEnum(type)}</span>
					</label>
				))}
			</div>

			<div className="tours-filter__group">
				<h3>Rating</h3>
				{ratingOptions.map((rating) => (
					<label className="tours-filter__check" key={rating.label}>
						<Checkbox
							size="small"
							checked={selectedRatingValue === rating.label}
							onChange={() => changeRating(rating.label)}
							icon={<StarRoundedIcon />}
							checkedIcon={<StarRoundedIcon />}
						/>
						<span>{rating.label}</span>
					</label>
				))}
			</div>

			<div className="tours-filter__group tours-filter__group--last">
				<h3>Max Guests</h3>
				<Select
					className="tours-filter__select"
					value={selectedGuestValue}
					onChange={(event) => changeGuests(event.target.value)}
					size="small"
				>
					{guestOptions.map((option) => (
						<MenuItem key={option.value} value={option.value}>
							{option.label}
						</MenuItem>
					))}
				</Select>
			</div>
		</motion.aside>
	);

	return (
		<>
			<div className="tours-filter__desktop">{content}</div>
			<Drawer anchor="left" open={isMobileOpen} onClose={onCloseMobile} className="tours-filter-drawer">
				{content}
			</Drawer>
		</>
	);
};

export default ToursFilterSidebar;
