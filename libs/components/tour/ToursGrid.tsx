import React from 'react';
import { Pagination, Stack, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import TourCard from './TourCard';
import { Tour } from '../../types/tour/tour';

interface ToursGridProps {
	tours: Tour[];
	total: number;
	currentPage: number;
	limit: number;
	onPageChange: (event: React.ChangeEvent<unknown>, value: number) => void;
	likeTourHandler: (user: any, id: string) => void;
}

const ToursGrid = ({ tours, total, currentPage, limit, onPageChange, likeTourHandler }: ToursGridProps) => {
	const pageCount = Math.ceil(total / limit);

	return (
		<Stack className="tours-grid-wrap">
			{tours?.length === 0 ? (
				<div className="no-data">
					<img src="/img/icons/icoAlert.svg" alt="" />
					<p>No Tours found!</p>
				</div>
			) : (
				<motion.div
					className="tours-grid"
					initial="hidden"
					animate="show"
					variants={{
						hidden: { opacity: 1 },
						show: {
							opacity: 1,
							transition: { staggerChildren: 0.08 },
						},
					}}
				>
					{tours.map((tour: Tour) => (
						<motion.div
							key={tour?._id}
							variants={{
								hidden: { opacity: 0, y: 24 },
								show: { opacity: 1, y: 0 },
							}}
							transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
						>
							<TourCard tour={tour} likeTourHandler={likeTourHandler} />
						</motion.div>
					))}
				</motion.div>
			)}

			{tours.length !== 0 && (
				<Stack className="pagination-config">
					<Stack className="pagination-box">
						<Pagination page={currentPage} count={pageCount} onChange={onPageChange} shape="circular" />
					</Stack>
					<Stack className="total-result">
						<Typography>Total {total} tour{total > 1 ? 's' : ''} available</Typography>
					</Stack>
				</Stack>
			)}
		</Stack>
	);
};

export default ToursGrid;
