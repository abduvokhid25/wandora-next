import React, { useState } from 'react';
import {
	Avatar, Box, Button, Chip, IconButton, InputAdornment, MenuItem,
	OutlinedInput, Pagination, Select, Table, TableBody, TableCell,
	TableContainer, TableHead, TableRow, Typography,
} from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import RateReviewOutlinedIcon from '@mui/icons-material/RateReviewOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import GradeOutlinedIcon from '@mui/icons-material/GradeOutlined';

// ── Mock data ────────────────────────────────────────────────────────────────

const STATS = [
	{ label: 'Total Reviews',     value: '1,256', change: '+12.4%', up: true,  icon: <RateReviewOutlinedIcon />, bg: '#ede9fe', color: '#7c3aed' },
	{ label: 'Published',         value: '1,156', change: '+10.8%', up: true,  icon: <CheckCircleOutlineIcon />, bg: '#d1fae5', color: '#059669' },
	{ label: 'Pending',           value: '64',    change: '+8.2%',  up: true,  icon: <AccessTimeOutlinedIcon />, bg: '#fef3c7', color: '#d97706' },
	{ label: 'Hidden / Rejected', value: '36',    change: '-5.6%',  up: false, icon: <CancelOutlinedIcon />,     bg: '#fee2e2', color: '#dc2626' },
	{ label: 'Average Rating',    value: '4.6 / 5', change: '+0.2', up: true,  icon: <GradeOutlinedIcon />,     bg: '#fef9c3', color: '#ca8a04' },
];

const REVIEWS = [
	{
		reviewerName: 'Emma Johnson',    reviewerContact: 'emma.johnson@email.com',
		text: 'Amazing experience! The guide was very knowledgeable and the itinerary was perfectly planned.',
		tourImg: '/img/hero/hero-1.jpg',    tourName: 'Istanbul Historical Journey', tourDest: 'Turkey',
		rating: 5, status: 'Published', date: 'May 17, 2026', time: '10:30 AM',
	},
	{
		reviewerName: 'Liam Smith',      reviewerContact: 'liam.smith@email.com',
		text: 'Loved every moment, especially the cultural activities.',
		tourImg: '/img/hero/herobali.png',  tourName: 'Bali Nature & Culture',       tourDest: 'Indonesia',
		rating: 4, status: 'Published', date: 'May 16, 2026', time: '02:15 PM',
	},
	{
		reviewerName: 'Olivia Brown',    reviewerContact: 'olivia.brown@email.com',
		text: 'The places were beautiful but the hotel could have been better.',
		tourImg: '/img/hero/hero-3.jpg',    tourName: 'Swiss Alps Adventure',        tourDest: 'Switzerland',
		rating: 3, status: 'Pending',   date: 'May 16, 2026', time: '11:20 AM',
	},
	{
		reviewerName: 'Noah Davis',      reviewerContact: 'noah.davis@email.com',
		text: 'Not satisfied with the itinerary. Too much time in bus.',
		tourImg: '/img/hero/hero-2.jpg',    tourName: 'Santorini Escape',            tourDest: 'Greece',
		rating: 2, status: 'Hidden',    date: 'May 15, 2026', time: '09:45 AM',
	},
	{
		reviewerName: 'Sophia Williams', reviewerContact: 'sophia.williams@email.com',
		text: 'A trip of a lifetime! Highly recommended to everyone.',
		tourImg: '/img/hero/hero-4.jpg',    tourName: 'Japan Explorer',              tourDest: 'Japan',
		rating: 5, status: 'Published', date: 'May 14, 2026', time: '02:30 PM',
	},
];

const TOUR_OPTIONS   = ['All Tours', ...REVIEWS.map((r) => r.tourName).filter((v, i, a) => a.indexOf(v) === i)];
const RATING_OPTIONS = ['All Ratings', '5 Stars', '4 Stars', '3 Stars', '2 Stars', '1 Star'];
const STATUS_OPTIONS = ['All Statuses', 'Published', 'Pending', 'Hidden'];

const STATUS_STYLE: Record<string, { bg: string; color: string }> = {
	Published: { bg: '#d1fae5', color: '#059669' },
	Pending:   { bg: '#fef3c7', color: '#d97706' },
	Hidden:    { bg: '#fee2e2', color: '#dc2626' },
};

const StarRating = ({ value }: { value: number }) => (
	<Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3 }}>
		{[1, 2, 3, 4, 5].map((n) =>
			n <= value
				? <StarRoundedIcon key={n} sx={{ fontSize: 16, color: '#f59e0b' }} />
				: <StarBorderRoundedIcon key={n} sx={{ fontSize: 16, color: '#e2e8f0' }} />
		)}
		<Typography sx={{ fontSize: 13, fontWeight: 600, color: '#475569', ml: 0.5 }}>{value}.0</Typography>
	</Box>
);

// ── Component ────────────────────────────────────────────────────────────────

const ReviewsPage = () => {
	const [search, setSearch] = useState('');
	const [tour, setTour]     = useState('All Tours');
	const [rating, setRating] = useState('All Ratings');
	const [status, setStatus] = useState('All Statuses');
	const [page, setPage]     = useState(1);

	const toStars = (r: string) => (r === 'All Ratings' ? 0 : parseInt(r.charAt(0)));

	const filtered = REVIEWS.filter((r) => {
		const q = search.toLowerCase();
		const matchSearch = r.reviewerName.toLowerCase().includes(q) || r.text.toLowerCase().includes(q) || r.tourName.toLowerCase().includes(q);
		const matchTour   = tour === 'All Tours'     || r.tourName === tour;
		const matchRating = rating === 'All Ratings' || r.rating === toStars(rating);
		const matchStatus = status === 'All Statuses' || r.status === status;
		return matchSearch && matchTour && matchRating && matchStatus;
	});

	return (
		<Box className="adDashboard">
			{/* Header */}
			<Box className="adHeader">
				<Box>
					<Typography className="adPageTitle">Reviews Management</Typography>
					<Typography className="adPageSub">Manage and moderate all reviews on the platform.</Typography>
				</Box>
			</Box>

			{/* Stats */}
			<Box className="adStatsRow" sx={{ gridTemplateColumns: 'repeat(5, 1fr)', mb: 2.5 }}>
				{STATS.map((s) => (
					<Box key={s.label} className="adStatCard">
						<Box className="adStatIcon" sx={{ background: s.bg, color: s.color }}>{s.icon}</Box>
						<Box className="adStatInfo">
							<Typography className="adStatLabel">{s.label}</Typography>
							<Typography className="adStatValue">{s.value}</Typography>
							<Box sx={{ display: 'flex', alignItems: 'center', gap: '3px', mt: '2px' }}>
								{s.up
									? <TrendingUpIcon sx={{ fontSize: 13, color: '#16a34a' }} />
									: <TrendingDownIcon sx={{ fontSize: 13, color: '#dc2626' }} />}
								<span style={{ fontSize: 11, fontWeight: 600, color: s.up ? '#16a34a' : '#dc2626' }}>{s.change}</span>
								<span className="adStatChangeSub"> vs last 7 days</span>
							</Box>
						</Box>
					</Box>
				))}
			</Box>

			{/* Table card */}
			<Box className="adCard" sx={{ p: 0, overflow: 'hidden' }}>
				{/* Filters */}
				<Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 2.5, py: 2, borderBottom: '1px solid #f1f5f9', flexWrap: 'wrap' }}>
					<OutlinedInput
						placeholder="Search reviews..."
						value={search}
						onChange={(e) => setSearch(e.target.value)}
						size="small"
						startAdornment={<InputAdornment position="start"><SearchRoundedIcon sx={{ fontSize: 17, color: '#94a3b8' }} /></InputAdornment>}
						sx={{ width: 220, fontSize: 13, borderRadius: '8px', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}
					/>
					<Select value={tour} onChange={(e) => setTour(e.target.value)} size="small"
						sx={{ fontSize: 13, borderRadius: '8px', minWidth: 130, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}>
						{TOUR_OPTIONS.map((t) => <MenuItem key={t} value={t} sx={{ fontSize: 13 }}>{t}</MenuItem>)}
					</Select>
					<Select value={rating} onChange={(e) => setRating(e.target.value)} size="small"
						sx={{ fontSize: 13, borderRadius: '8px', minWidth: 118, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}>
						{RATING_OPTIONS.map((r) => <MenuItem key={r} value={r} sx={{ fontSize: 13 }}>{r}</MenuItem>)}
					</Select>
					<Select value={status} onChange={(e) => setStatus(e.target.value)} size="small"
						sx={{ fontSize: 13, borderRadius: '8px', minWidth: 130, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}>
						{STATUS_OPTIONS.map((s) => <MenuItem key={s} value={s} sx={{ fontSize: 13 }}>{s}</MenuItem>)}
					</Select>
					<Button startIcon={<TuneRoundedIcon />}
						sx={{ fontSize: 13, fontWeight: 500, borderRadius: '8px', border: '1px solid #e2e8f0', color: '#475569', textTransform: 'none', background: '#fff', '&:hover': { background: '#f8fafc' } }}>
						More Filters
					</Button>
					<Box sx={{ flex: 1 }} />
					<Button startIcon={<FileDownloadOutlinedIcon />}
						sx={{ fontSize: 13, fontWeight: 500, borderRadius: '8px', border: '1px solid #e2e8f0', color: '#475569', textTransform: 'none', background: '#fff', '&:hover': { background: '#f8fafc' } }}>
						Export
					</Button>
				</Box>

				{/* Table */}
				<TableContainer>
					<Table>
						<TableHead>
							<TableRow sx={{ '& th': { fontSize: 12, fontWeight: 600, color: '#94a3b8', borderBottom: '1px solid #f1f5f9', py: 1.5, whiteSpace: 'nowrap' } }}>
								<TableCell sx={{ pl: 3 }}>Review</TableCell>
								<TableCell>Tour</TableCell>
								<TableCell>Customer</TableCell>
								<TableCell>Rating</TableCell>
								<TableCell>Status</TableCell>
								<TableCell>Date</TableCell>
								<TableCell align="right" sx={{ pr: 3 }}>Actions</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{filtered.length === 0 && (
								<TableRow>
									<TableCell colSpan={7} align="center" sx={{ py: 6, color: '#94a3b8', fontSize: 14 }}>
										No reviews found
									</TableCell>
								</TableRow>
							)}
							{filtered.map((r, i) => (
								<TableRow key={i} hover sx={{ '& td': { borderBottom: '1px solid #f8fafc', py: 1.8 }, '&:last-child td': { borderBottom: 0 } }}>
									{/* Review */}
									<TableCell sx={{ pl: 3, maxWidth: 280 }}>
										<Box sx={{ display: 'flex', gap: 1.5 }}>
											<Avatar sx={{ width: 34, height: 34, fontSize: 13, background: '#e0e7ff', color: '#4f46e5', flexShrink: 0, mt: 0.3 }}>
												{r.reviewerName.charAt(0)}
											</Avatar>
											<Typography sx={{ fontSize: 13, color: '#334155', lineHeight: 1.55 }}>{r.text}</Typography>
										</Box>
									</TableCell>

									{/* Tour */}
									<TableCell sx={{ minWidth: 195 }}>
										<Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
											<Avatar variant="rounded" src={r.tourImg}
												sx={{ width: 40, height: 32, borderRadius: '6px', flexShrink: 0 }} />
											<Box>
												<Typography sx={{ fontSize: 13, fontWeight: 600, color: '#1e293b', lineHeight: 1.3 }}>{r.tourName}</Typography>
												<Typography sx={{ fontSize: 11, color: '#94a3b8' }}>{r.tourDest}</Typography>
											</Box>
										</Box>
									</TableCell>

									{/* Customer */}
									<TableCell sx={{ minWidth: 185 }}>
										<Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
											<Avatar sx={{ width: 32, height: 32, fontSize: 12, background: '#f1f5f9', color: '#64748b' }}>
												{r.reviewerName.charAt(0)}
											</Avatar>
											<Box>
												<Typography sx={{ fontSize: 13, fontWeight: 600, color: '#1e293b', lineHeight: 1.3 }}>{r.reviewerName}</Typography>
												<Typography sx={{ fontSize: 11, color: '#94a3b8' }}>{r.reviewerContact}</Typography>
											</Box>
										</Box>
									</TableCell>

									{/* Rating */}
									<TableCell><StarRating value={r.rating} /></TableCell>

									{/* Status */}
									<TableCell>
										<Chip label={r.status} size="small" sx={{
											fontSize: 11, height: 22, fontWeight: 600, borderRadius: '6px',
											background: STATUS_STYLE[r.status]?.bg ?? '#f1f5f9',
											color: STATUS_STYLE[r.status]?.color ?? '#64748b',
										}} />
									</TableCell>

									{/* Date */}
									<TableCell>
										<Typography sx={{ fontSize: 13, color: '#475569', lineHeight: 1.4 }}>{r.date}</Typography>
										<Typography sx={{ fontSize: 11, color: '#94a3b8' }}>{r.time}</Typography>
									</TableCell>

									{/* Actions */}
									<TableCell align="right" sx={{ pr: 2 }}>
										<Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 0.5 }}>
											<IconButton size="small" sx={{ color: '#94a3b8', '&:hover': { color: '#4f46e5', background: '#eef2ff' } }}>
												<VisibilityOutlinedIcon sx={{ fontSize: 17 }} />
											</IconButton>
											<IconButton size="small" sx={{ color: '#94a3b8', '&:hover': { color: '#0891b2', background: '#e0f7fa' } }}>
												<EditOutlinedIcon sx={{ fontSize: 17 }} />
											</IconButton>
											<IconButton size="small" sx={{ color: '#94a3b8', '&:hover': { color: '#dc2626', background: '#fee2e2' } }}>
												<DeleteOutlineIcon sx={{ fontSize: 17 }} />
											</IconButton>
										</Box>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</TableContainer>

				{/* Pagination */}
				<Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3, py: 2, borderTop: '1px solid #f1f5f9' }}>
					<Typography sx={{ fontSize: 12, color: '#64748b' }}>
						Showing 1 to {filtered.length} of 1,256 reviews
					</Typography>
					<Pagination count={252} page={page} onChange={(_, p) => setPage(p)} size="small"
						sx={{ '& .MuiPaginationItem-root': { fontSize: 12, borderRadius: '6px' }, '& .Mui-selected': { background: '#7c3aed !important', color: '#fff' } }} />
				</Box>
			</Box>
		</Box>
	);
};

export default ReviewsPage;
