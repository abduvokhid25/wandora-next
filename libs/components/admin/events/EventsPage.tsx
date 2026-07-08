import React, { useState } from 'react';
import {
	Avatar, Box, Button, Chip, IconButton, InputAdornment, MenuItem,
	OutlinedInput, Pagination, Select, Table, TableBody, TableCell,
	TableContainer, TableHead, TableRow, Typography,
} from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import LocalActivityOutlinedIcon from '@mui/icons-material/LocalActivityOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';

// ── Mock data ────────────────────────────────────────────────────────────────

const EVENTS = [
	{
		img: '/img/hero/herobali.png',  name: 'Bali Arts Festival',
		location: 'Bali, Indonesia',    date: 'Jun 15 – Jun 20, 2026',
		status: 'Published', sold: 1240, capacity: 2000,
	},
	{
		img: '/img/hero/hero-1.jpg',    name: 'Istanbul Music Festival',
		location: 'Istanbul, Turkey',   date: 'Jul 1 – Jul 15, 2026',
		status: 'Published', sold: 480, capacity: 1500,
	},
	{
		img: '/img/hero/hero-3.jpg',    name: 'Oktoberfest Munich',
		location: 'Munich, Germany',    date: 'Sep 20 – Oct 5, 2026',
		status: 'Draft',    sold: 0,    capacity: 0,
	},
	{
		img: '/img/hero/hero-4.jpg',    name: 'Cherry Blossom Festival',
		location: 'Tokyo, Japan',       date: 'Mar 20 – Apr 5, 2026',
		status: 'Published', sold: 3300, capacity: 3500,
	},
	{
		img: '/img/hero/hero-2.jpg',    name: 'Paris Wine & Cheese',
		location: 'Paris, France',      date: 'Jul 10 – Jul 20, 2026',
		status: 'Published', sold: 540, capacity: 800,
	},
];

const STATUS_STYLE: Record<string, { bg: string; color: string }> = {
	Published: { bg: '#d1fae5', color: '#059669' },
	Draft:     { bg: '#f1f5f9', color: '#64748b' },
	Cancelled: { bg: '#fee2e2', color: '#dc2626' },
};

const STATUS_OPTIONS = ['All Statuses', 'Published', 'Draft', 'Cancelled'];

// ── Component ────────────────────────────────────────────────────────────────

const EventsPage = () => {
	const [search, setSearch]   = useState('');
	const [status, setStatus]   = useState('All Statuses');
	const [page, setPage]       = useState(1);

	const filtered = EVENTS.filter((e) => {
		const q = search.toLowerCase();
		const matchSearch = e.name.toLowerCase().includes(q) || e.location.toLowerCase().includes(q);
		const matchStatus = status === 'All Statuses' || e.status === status;
		return matchSearch && matchStatus;
	});

	return (
		<Box className="adDashboard">
			{/* Header */}
			<Box className="adHeader">
				<Box>
					<Typography className="adPageTitle">Events Management</Typography>
					<Typography className="adPageSub">Create and manage events on the platform.</Typography>
				</Box>
				<Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
					<OutlinedInput
						placeholder="Search events..."
						value={search}
						onChange={(e) => setSearch(e.target.value)}
						size="small"
						startAdornment={<InputAdornment position="start"><SearchRoundedIcon sx={{ fontSize: 17, color: '#94a3b8' }} /></InputAdornment>}
						sx={{ width: 210, fontSize: 13, borderRadius: '8px', background: '#fff', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}
					/>
					<Select value={status} onChange={(e) => setStatus(e.target.value)} size="small"
						sx={{ fontSize: 13, borderRadius: '8px', minWidth: 140, background: '#fff', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}>
						{STATUS_OPTIONS.map((s) => <MenuItem key={s} value={s} sx={{ fontSize: 13 }}>{s}</MenuItem>)}
					</Select>
					<Button startIcon={<TuneRoundedIcon />}
						sx={{ fontSize: 13, fontWeight: 500, borderRadius: '8px', border: '1px solid #e2e8f0', color: '#475569', textTransform: 'none', background: '#fff', '&:hover': { background: '#f8fafc' } }}>
						Filters
					</Button>
					<Button variant="contained" startIcon={<AddRoundedIcon />}
						sx={{ fontSize: 13, fontWeight: 600, borderRadius: '8px', background: '#b59661', textTransform: 'none', boxShadow: 'none', '&:hover': { background: '#a07d4f', boxShadow: 'none' } }}>
						Add New Event
					</Button>
				</Box>
			</Box>

			{/* Table card */}
			<Box className="adCard" sx={{ p: 0, overflow: 'hidden' }}>
				<TableContainer>
					<Table>
						<TableHead>
							<TableRow sx={{ '& th': { fontSize: 12, fontWeight: 600, color: '#94a3b8', borderBottom: '1px solid #f1f5f9', py: 1.5, whiteSpace: 'nowrap' } }}>
								<TableCell sx={{ pl: 3 }}>Event</TableCell>
								<TableCell>Location</TableCell>
								<TableCell>Date</TableCell>
								<TableCell>Status</TableCell>
								<TableCell>Tickets Sold</TableCell>
								<TableCell align="right" sx={{ pr: 3 }}>Actions</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{filtered.length === 0 && (
								<TableRow>
									<TableCell colSpan={6} align="center" sx={{ py: 6, color: '#94a3b8', fontSize: 14 }}>
										No events found
									</TableCell>
								</TableRow>
							)}
							{filtered.map((ev, i) => {
								const pct = ev.capacity > 0 ? Math.round((ev.sold / ev.capacity) * 100) : 0;
								return (
									<TableRow key={i} hover sx={{ '& td': { borderBottom: '1px solid #f8fafc', py: 1.8 }, '&:last-child td': { borderBottom: 0 } }}>
										{/* Event */}
										<TableCell sx={{ pl: 3, minWidth: 250 }}>
											<Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
												<Avatar variant="rounded" src={ev.img} sx={{ width: 56, height: 42, borderRadius: '8px', flexShrink: 0 }} />
												<Typography sx={{ fontSize: 13, fontWeight: 600, color: '#1e293b' }}>{ev.name}</Typography>
											</Box>
										</TableCell>

										{/* Location */}
										<TableCell>
											<Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
												<LocationOnOutlinedIcon sx={{ fontSize: 15, color: '#94a3b8' }} />
												<Typography sx={{ fontSize: 13, color: '#475569' }}>{ev.location}</Typography>
											</Box>
										</TableCell>

										{/* Date */}
										<TableCell sx={{ fontSize: 13, color: '#475569', whiteSpace: 'nowrap' }}>{ev.date}</TableCell>

										{/* Status */}
										<TableCell>
											<Chip label={ev.status} size="small" sx={{
												fontSize: 11, height: 22, fontWeight: 600, borderRadius: '6px',
												background: STATUS_STYLE[ev.status]?.bg ?? '#f1f5f9',
												color: STATUS_STYLE[ev.status]?.color ?? '#64748b',
											}} />
										</TableCell>

										{/* Tickets */}
										<TableCell sx={{ minWidth: 160 }}>
											<Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
												<LocalActivityOutlinedIcon sx={{ fontSize: 15, color: '#94a3b8' }} />
												<Box sx={{ flex: 1 }}>
													<Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
														<Typography sx={{ fontSize: 12, color: '#475569' }}>
															{ev.sold.toLocaleString()} / {ev.capacity.toLocaleString() || '—'}
														</Typography>
														{ev.capacity > 0 && (
															<Typography sx={{ fontSize: 12, fontWeight: 600, color: pct >= 80 ? '#dc2626' : '#059669' }}>{pct}%</Typography>
														)}
													</Box>
													{ev.capacity > 0 && (
														<Box sx={{ height: 4, borderRadius: 2, background: '#f1f5f9', overflow: 'hidden' }}>
															<Box sx={{ height: '100%', width: `${pct}%`, background: pct >= 80 ? '#dc2626' : '#059669', borderRadius: 2 }} />
														</Box>
													)}
												</Box>
											</Box>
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
								);
							})}
						</TableBody>
					</Table>
				</TableContainer>

				{/* Pagination */}
				<Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3, py: 2, borderTop: '1px solid #f1f5f9' }}>
					<Typography sx={{ fontSize: 12, color: '#64748b' }}>
						Showing 1 to {filtered.length} of 20 events
					</Typography>
					<Pagination count={4} page={page} onChange={(_, p) => setPage(p)} size="small"
						sx={{ '& .MuiPaginationItem-root': { fontSize: 12, borderRadius: '6px' }, '& .Mui-selected': { background: '#b59661 !important', color: '#fff' } }} />
				</Box>
			</Box>
		</Box>
	);
};

export default EventsPage;
