import React from 'react';
import Link from 'next/link';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';

interface TourBreadcrumbProps {
	title?: string;
}

const TourBreadcrumb = ({ title }: TourBreadcrumbProps) => {
	return (
		<nav className="tour-detail-breadcrumb" aria-label="Breadcrumb">
			<Link href="/">Home</Link>
			<ChevronRightRoundedIcon />
			<Link href="/tours">Tours</Link>
			<ChevronRightRoundedIcon />
			<span>{title || 'Tour Details'}</span>
		</nav>
	);
};

export default TourBreadcrumb;
