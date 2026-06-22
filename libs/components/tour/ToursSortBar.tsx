import React, { MouseEvent } from 'react';
import { Button, Menu, MenuItem } from '@mui/material';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';

interface ToursSortBarProps {
	total: number;
	sortName: string;
	anchorEl: null | HTMLElement;
	sortingOpen: boolean;
	onSortClick: (event: MouseEvent<HTMLElement>) => void;
	onSortClose: () => void;
	onSortSelect: (event: React.MouseEvent<HTMLLIElement>) => void;
	onOpenMobileFilters: () => void;
}

const ToursSortBar = ({
	total,
	sortName,
	anchorEl,
	sortingOpen,
	onSortClick,
	onSortClose,
	onSortSelect,
	onOpenMobileFilters,
}: ToursSortBarProps) => {
	return (
		<div className="tours-sortbar">
			<div className="tours-sortbar__count">Showing {total} tours</div>
			<div className="tours-sortbar__actions">
				<Button className="tours-sortbar__filter-btn" onClick={onOpenMobileFilters} startIcon={<TuneRoundedIcon />}>
					Filters
				</Button>
				<span>Sort by:</span>
				<Button className="tours-sortbar__sort-btn" onClick={onSortClick} endIcon={<KeyboardArrowDownRoundedIcon />}>
					{sortName}
				</Button>
				<Menu anchorEl={anchorEl} open={sortingOpen} onClose={onSortClose} className="tours-sortbar__menu">
					<MenuItem onClick={onSortSelect} id="popular" disableRipple>
						Most Popular
					</MenuItem>
					<MenuItem onClick={onSortSelect} id="lowest" disableRipple>
						Price Low to High
					</MenuItem>
					<MenuItem onClick={onSortSelect} id="rating" disableRipple>
						Rating
					</MenuItem>
					<MenuItem onClick={onSortSelect} id="newest" disableRipple>
						Newest
					</MenuItem>
				</Menu>
			</div>
		</div>
	);
};

export default ToursSortBar;
