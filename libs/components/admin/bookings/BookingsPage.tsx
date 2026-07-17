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
import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import AttachMoneyRoundedIcon from '@mui/icons-material/AttachMoneyRounded';

// ── Mock data ────────────────────────────────────────────────────────────────

const STATS = [
	{ label: 'Total Bookings', value: '1,284', change: '+12.4%', up: true,  icon: <EventNoteOutlinedIcon />,  bg: '#ede9fe', color: '#7c3aed' },
	{ label: 'Confirmed',      value: '886',   change: '+10.3%', up: true,  icon: <CheckCircleOutlineIcon />, bg: '#d1fae5', color: '#059669' },
	{ label: 'Pending',        value: '281',   change: '+8.6%',  up: true,  icon: <AccessTimeOutlinedIcon />, bg: '#fef3c7', color: '#d97706' },
	{ label: 'Cancelled',      value: '117',   change: '-4.2%',  up: false, icon: <CancelOutlinedIcon />,     bg: '#fee2e2', color: '#dc2626' },
	{ label: 'Total Revenue',  value: '$128,450', change: '+18.6%', up: true, icon: <AttachMoneyRoundedIcon />, bg: '#e0f2fe', color: '#0284c7' },
];

const BOOKINGS = [
	{
		id: '#BK-12568', customer: 'Emma Johnson',    contact: 'emma.johnson@email.com',
		tourImg: '/img/hero/hero-1.jpg',    tourName: 'Istanbul Historical Journey',
		travelDate: 'May 25 – May 30, 2026', guests: '2 Adults',  amount: '$580',
		payment: 'Paid',     status: 'Confirmed', bookedDate: 'May 18, 2026', bookedTime: '10:30 AM',
	},
	{
		id: '#BK-12567', customer: 'Liam Smith',      contact: 'liam.smith@email.com',
		tourImg: '/img/hero/herobali.png',  tourName: 'Bali Nature & Culture',
		travelDate: 'Jun 2 – Jun 8, 2026',   guests: '2 Adults',  amount: '$750',
		payment: 'Paid',     status: 'Pending',   bookedDate: 'May 17, 2026', bookedTime: '03:15 PM',
	},
	{
		id: '#BK-12566', customer: 'Olivia Brown',    contact: 'olivia.brown@email.com',
		tourImg: '/img/hero/hero-3.jpg',    tourName: 'Swiss Alps Adventure',
		travelDate: 'Jun 10 – Jun 16, 2026', guests: '1 Adult',   amount: '$950',
		payment: 'Paid',     status: 'Confirmed', bookedDate: 'May 16, 2026', bookedTime: '11:20 AM',
	},
	{
		id: '#BK-12565', customer: 'Noah Davis',      contact: 'noah.davis@email.com',
		tourImg: '/img/hero/hero-2.jpg',    tourName: 'Santorini Escape',
		travelDate: 'May 28 – May 31, 2026', guests: '2 Adults',  amount: '$620',
		payment: 'Refunded', status: 'Cancelled', bookedDate: 'May 15, 2026', bookedTime: '09:45 AM',
	},
	{
		id: '#BK-12564', customer: 'Sophia Williams', contact: 'sophia.williams@email.com',
		tourImg: '/img/hero/hero-4.jpg',    tourName: 'Japan Explorer',
		travelDate: 'Jun 5 – Jun 14, 2026',  guests: '3 Adults',  amount: '$1,150',
		payment: 'Paid',     status: 'Confirmed', bookedDate: 'May 14, 2026', bookedTime: '02:30 PM',
	},
];

const STATUS_STYLE: Record<string, { bg: string; color: string }> = {
	Confirmed: { bg: '#d1fae5', color: '#059669' },
	Pending:   { bg: '#fef3c7', color: '#d97706' },
	Cancelled: { bg: '#fee2e2', color: '#dc2626' },
};

const PAYMENT_STYLE: Record<string, { bg: string; color: string }> = {
	Paid:     { bg: '#e0f2fe', color: '#0284c7' },
	Refunded: { bg: '#f1f5f9', color: '#64748b' },
};

// ── Component ────────────────────────────────────────────────────────────────

const BookingsPage = () => {
	const [search, setSearch] = useState('');
	const [status, setStatus] = useState('All Status');
	const [tour, setTour]     = useState('All Tours');
	const [page, setPage]     = useState(1);

	const allTourNames = ['All Tours', ...BOOKINGS.map((b) => b.tourName).filter((v, i, a) => a.indexOf(v) === i)];

	const filtered = BOOKINGS.filter((b) => {
		const q = search.toLowerCase();
		const matchSearch = b.customer.toLowerCase().includes(q) || b.tourName.toLowerCase().includes(q) || b.id.toLowerCase().includes(q);
		const matchStatus = status === 'All Status' || b.status === status;
		const matchTour   = tour === 'All Tours'    || b.tourName === tour;
		return matchSearch && matchStatus && matchTour;
	});

	return (
		<div className="adDashboard">
			{/* Header */}
			<div className="adHeader">
				<div>
					<Typography className="adPageTitle">Bookings Management</Typography>
					<Typography className="adPageSub">View and manage all bookings on the platform.</Typography>
				</div>
			</div>

			{/* Stats */}
			{/* eslint-disable-next-line @typescript-eslint/ban-ts-comment */}
			{/* @ts-ignore */}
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
						placeholder="Search bookings..."
						value={search}
						onChange={(e) => setSearch(e.target.value)}
						size="small"
						startAdornment={<InputAdornment position="start"><SearchRoundedIcon sx={{ fontSize: 17, color: '#94a3b8' }} /></InputAdornment>}
						sx={{ width: 220, fontSize: 13, borderRadius: '8px', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}
					/>
					<Select
						value={status}
						onChange={(e) => setStatus(e.target.value)}
						size="small"
						sx={{ fontSize: 13, borderRadius: '8px', minWidth: 128, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}
					>
						{['All Status', 'Confirmed', 'Pending', 'Cancelled'].map((s) => (
							<MenuItem key={s} value={s} sx={{ fontSize: 13 }}>{s}</MenuItem>
						))}
					</Select>
					<Select
						value={tour}
						onChange={(e) => setTour(e.target.value)}
						size="small"
						sx={{ fontSize: 13, borderRadius: '8px', minWidth: 130, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}
					>
						{allTourNames.map((t) => (
							<MenuItem key={t} value={t} sx={{ fontSize: 13 }}>{t}</MenuItem>
						))}
					</Select>
					<Button
						startIcon={<TuneRoundedIcon />}
						sx={{ fontSize: 13, fontWeight: 500, borderRadius: '8px', border: '1px solid #e2e8f0', color: '#475569', textTransform: 'none', background: '#fff', '&:hover': { background: '#f8fafc' } }}
					>
						More Filters
					</Button>
					<Box sx={{ flex: 1 }} />
					<Button
						startIcon={<FileDownloadOutlinedIcon />}
						sx={{ fontSize: 13, fontWeight: 500, borderRadius: '8px', border: '1px solid #e2e8f0', color: '#475569', textTransform: 'none', background: '#fff', '&:hover': { background: '#f8fafc' } }}
					>
						Export
					</Button>
				</Box>

				{/* Table */}
				<TableContainer>
					<Table>
						<TableHead>
							<TableRow sx={{ '& th': { fontSize: 12, fontWeight: 600, color: '#94a3b8', borderBottom: '1px solid #f1f5f9', py: 1.5, whiteSpace: 'nowrap' } }}>
								<TableCell sx={{ pl: 3 }}>Booking ID</TableCell>
								<TableCell>Customer</TableCell>
								<TableCell>Tour</TableCell>
								<TableCell>Travel Date</TableCell>
								<TableCell>Guests</TableCell>
								<TableCell>Amount</TableCell>
								<TableCell>Payment</TableCell>
								<TableCell>Status</TableCell>
								<TableCell>Booked At</TableCell>
								<TableCell align="right" sx={{ pr: 3 }}>Actions</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{filtered.length === 0 && (
								<TableRow>
									<TableCell colSpan={10} align="center" sx={{ py: 6, color: '#94a3b8', fontSize: 14 }}>
										No bookings found
									</TableCell>
								</TableRow>
							)}
							{filtered.map((b, i) => (
								<TableRow key={i} hover sx={{ '& td': { borderBottom: '1px solid #f8fafc', py: 1.8 }, '&:last-child td': { borderBottom: 0 } }}>
									{/* ID */}
									<TableCell sx={{ pl: 3 }}>
										<Typography sx={{ fontSize: 13, fontWeight: 600, color: '#7c3aed', cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}>
											{b.id}
										</Typography>
									</TableCell>

									{/* Customer */}
									<TableCell sx={{ minWidth: 200 }}>
										<Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
											<Avatar sx={{ width: 34, height: 34, fontSize: 13, background: '#e0e7ff', color: '#4f46e5' }}>
												{b.customer.charAt(0)}
											</Avatar>
											<Box>
												<Typography sx={{ fontSize: 13, fontWeight: 600, color: '#1e293b', lineHeight: 1.3 }}>{b.customer}</Typography>
												<Typography sx={{ fontSize: 11, color: '#94a3b8' }}>{b.contact}</Typography>
											</Box>
										</Box>
									</TableCell>

									{/* Tour */}
									<TableCell sx={{ minWidth: 210 }}>
										<Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
											<Avatar variant="rounded" src={b.tourImg} sx={{ width: 40, height: 32, borderRadius: '6px', flexShrink: 0 }} />
											<Typography sx={{ fontSize: 13, fontWeight: 500, color: '#1e293b' }}>{b.tourName}</Typography>
										</Box>
									</TableCell>

									{/* Travel Date */}
									<TableCell sx={{ fontSize: 13, color: '#475569', whiteSpace: 'nowrap' }}>{b.travelDate}</TableCell>

									{/* Guests */}
									<TableCell sx={{ fontSize: 13, color: '#475569', whiteSpace: 'nowrap' }}>{b.guests}</TableCell>

									{/* Amount */}
									<TableCell sx={{ fontSize: 13, fontWeight: 700, color: '#1e293b' }}>{b.amount}</TableCell>

									{/* Payment */}
									<TableCell>
										<Chip
											label={b.payment}
											size="small"
											sx={{
												fontSize: 11, height: 22, fontWeight: 600, borderRadius: '6px',
												background: PAYMENT_STYLE[b.payment]?.bg ?? '#f1f5f9',
												color: PAYMENT_STYLE[b.payment]?.color ?? '#64748b',
											}}
										/>
									</TableCell>

									{/* Status */}
									<TableCell>
										<Chip
											label={b.status}
											size="small"
											sx={{
												fontSize: 11, height: 22, fontWeight: 600, borderRadius: '6px',
												background: STATUS_STYLE[b.status]?.bg ?? '#f1f5f9',
												color: STATUS_STYLE[b.status]?.color ?? '#64748b',
											}}
										/>
									</TableCell>

									{/* Booked At */}
									<TableCell>
										<Typography sx={{ fontSize: 13, color: '#475569', lineHeight: 1.4 }}>{b.bookedDate}</Typography>
										<Typography sx={{ fontSize: 11, color: '#94a3b8' }}>{b.bookedTime}</Typography>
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
						Showing 1 to {filtered.length} of 1,284 bookings
					</Typography>
					<Pagination
						count={257}
						page={page}
						onChange={(_, p) => setPage(p)}
						size="small"
						sx={{
							'& .MuiPaginationItem-root': { fontSize: 12, borderRadius: '6px' },
							'& .Mui-selected': { background: '#7c3aed !important', color: '#fff' },
						}}
					/>
				</Box>
			</Box>
		</div>
	);
};

export default BookingsPage;
