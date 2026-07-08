import React, { useMemo, useState } from 'react';
import {
	Box, Button, Chip, IconButton, InputAdornment, MenuItem, OutlinedInput,
	Pagination, Select, Table, TableBody, TableCell, TableHead, TableRow,
	TableContainer, Typography, Avatar,
} from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import PublicOutlinedIcon from '@mui/icons-material/PublicOutlined';
import RemoveRedEyeOutlinedIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import WorkOutlineOutlinedIcon from '@mui/icons-material/WorkOutlineOutlined';
import { useQuery } from '@apollo/client';
import { GET_ALL_TOURS_BY_ADMIN } from '../../../../apollo/admin/query';
import { REACT_APP_API_URL } from '../../../config';

const Bx = Box as any;

// ── Static destination metadata (flags / country names not in backend) ───────

const DEST_META: Record<string, { displayName: string; country: string; flag: string; desc: string }> = {
	TURKEY:      { displayName: 'Istanbul',    country: 'Turkey',      flag: '🇹🇷', desc: 'Historic crossroads of East and West' },
	MALDIVES:    { displayName: 'Maldives',    country: 'Maldives',    flag: '🇲🇻', desc: 'Tropical paradise with crystal waters' },
	JAPAN:       { displayName: 'Tokyo',       country: 'Japan',       flag: '🇯🇵', desc: 'Blend of ancient tradition and modernity' },
	DUBAI:       { displayName: 'Dubai',       country: 'UAE',         flag: '🇦🇪', desc: 'Ultramodern skyline in the desert' },
	BARCELONA:   { displayName: 'Barcelona',   country: 'Spain',       flag: '🇪🇸', desc: 'Art, architecture and Mediterranean coast' },
	BALI:        { displayName: 'Bali',        country: 'Indonesia',   flag: '🇮🇩', desc: 'Island of gods, culture and nature' },
	FRANCE:      { displayName: 'Paris',       country: 'France',      flag: '🇫🇷', desc: 'City of light, art and gastronomy' },
	SWITZERLAND: { displayName: 'Swiss Alps',  country: 'Switzerland', flag: '🇨🇭', desc: 'Majestic alpine scenery and adventure' },
	ITALY:       { displayName: 'Rome',        country: 'Italy',       flag: '🇮🇹', desc: 'Eternal city of history and cuisine' },
};

const STATUS_STYLE: Record<string, { bg: string; color: string }> = {
	Active:   { bg: '#d1fae5', color: '#059669' },
	Inactive: { bg: '#f1f5f9', color: '#64748b' },
};

const PAGE_SIZE = 8;

// ── Component ────────────────────────────────────────────────────────────────

const DestinationsPage = () => {
	const [search, setSearch] = useState('');
	const [countryFilter, setCountryFilter] = useState('All Countries');
	const [statusFilter, setStatusFilter] = useState('All Status');
	const [page, setPage] = useState(1);

	const { data: toursRes } = useQuery(GET_ALL_TOURS_BY_ADMIN, {
		variables: { input: { page: 1, limit: 200 } },
	});

	const allTours: any[] = toursRes?.getAllToursByAdmin?.list ?? [];
	const totalTours = toursRes?.getAllToursByAdmin?.metaCounter?.total ?? 0;

	// Aggregate tours by tourDestination
	const destinations = useMemo(() => {
		const destMap = new Map<string, any[]>();
		allTours.forEach((t) => {
			const key: string = t.tourDestination ?? 'UNKNOWN';
			if (!destMap.has(key)) destMap.set(key, []);
			destMap.get(key)!.push(t);
		});

		return Array.from(destMap.entries()).map(([key, tours]) => {
			const meta = DEST_META[key] ?? { displayName: key, country: key, flag: '🌍', desc: '' };
			const hasActiveTour = tours.some((t) => t.tourStatus === 'ACTIVE');
			const earliest = tours.reduce((a: any, b: any) =>
				new Date(a.createdAt) < new Date(b.createdAt) ? a : b,
			);
			return {
				key,
				displayName: meta.displayName,
				country: meta.country,
				flag: meta.flag,
				desc: meta.desc,
				img: tours[0]?.tourImages?.[0] ?? null,
				tourCount: tours.length,
				status: hasActiveTour ? 'Active' : 'Inactive',
				createdAt: earliest.createdAt as string,
			};
		});
	}, [allTours]);

	// Derived stats
	const totalDestinations = destinations.length;
	const activeDestinations = destinations.filter((d) => d.status === 'Active').length;
	const uniqueCountries = new Set(destinations.map((d) => d.country)).size;

	const stats = [
		{ label: 'Total Destinations',  value: String(totalDestinations), change: null,    icon: <MapOutlinedIcon />,           bg: '#e0e7ff', color: '#4f46e5' },
		{ label: 'Active Destinations', value: String(activeDestinations), change: null,   icon: <PublicOutlinedIcon />,        bg: '#d1fae5', color: '#059669' },
		{ label: 'Total Countries',     value: String(uniqueCountries),    change: null,   icon: <RemoveRedEyeOutlinedIcon />,  bg: '#fef3c7', color: '#d97706' },
		{ label: 'Total Tours',         value: String(totalTours),         change: null,   icon: <WorkOutlineOutlinedIcon />,   bg: '#ede9fe', color: '#7c3aed' },
	];

	// Dynamic country list for filter dropdown
	const countryOptions = ['All Countries', ...Array.from(new Set(destinations.map((d) => d.country))).sort()];

	// Client-side filtering
	const filtered = destinations.filter((d) => {
		const q = search.toLowerCase();
		const matchSearch = d.displayName.toLowerCase().includes(q) || d.country.toLowerCase().includes(q);
		const matchCountry = countryFilter === 'All Countries' || d.country === countryFilter;
		const matchStatus = statusFilter === 'All Status' || d.status === statusFilter;
		return matchSearch && matchCountry && matchStatus;
	});

	const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
	const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

	const formatDate = (iso: string) =>
		new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

	return (
		<Bx className="adDashboard">
			{/* ── Header ── */}
			<Bx className="adHeader">
				<Bx>
					<Typography className="adPageTitle">Destinations Management</Typography>
					<Typography className="adPageSub">Manage all travel destinations on the platform.</Typography>
				</Bx>
				<Button
					variant="contained"
					startIcon={<AddRoundedIcon />}
					sx={{
						fontSize: 13, fontWeight: 600, borderRadius: '8px',
						background: '#4f46e5', textTransform: 'none', boxShadow: 'none',
						'&:hover': { background: '#4338ca', boxShadow: 'none' },
					}}
				>
					Add New Destination
				</Button>
			</Bx>

			{/* ── Stats ── */}
			<Bx className="adStatsRow" sx={{ gridTemplateColumns: 'repeat(4, 1fr)', mb: 2.5 }}>
				{stats.map((s) => (
					<Bx key={s.label} className="adStatCard">
						<Bx className="adStatIcon" sx={{ background: s.bg, color: s.color }}>{s.icon}</Bx>
						<Bx className="adStatInfo">
							<Typography className="adStatLabel">{s.label}</Typography>
							<Typography className="adStatValue">{s.value}</Typography>
							<Bx className="adStatChange">
								{s.change && (
									<><TrendingUpIcon sx={{ fontSize: 13, color: '#16a34a', mr: '3px' }} /><span>{s.change}</span></>
								)}
								<span className="adStatChangeSub"> from all tours</span>
							</Bx>
						</Bx>
					</Bx>
				))}
			</Bx>

			{/* ── Table card ── */}
			<Bx className="adCard" sx={{ p: 0, overflow: 'hidden' }}>
				{/* Filter row */}
				<Bx sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 2.5, py: 2, borderBottom: '1px solid #f1f5f9', flexWrap: 'wrap' }}>
					<OutlinedInput
						placeholder="Search destinations..."
						value={search}
						onChange={(e) => { setSearch(e.target.value); setPage(1); }}
						size="small"
						startAdornment={<InputAdornment position="start"><SearchRoundedIcon sx={{ fontSize: 17, color: '#94a3b8' }} /></InputAdornment>}
						sx={{ width: 240, fontSize: 13, borderRadius: '8px', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}
					/>
					<Select
						value={countryFilter}
						onChange={(e) => { setCountryFilter(e.target.value); setPage(1); }}
						size="small"
						sx={{ fontSize: 13, borderRadius: '8px', minWidth: 148, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}
					>
						{countryOptions.map((c) => <MenuItem key={c} value={c} sx={{ fontSize: 13 }}>{c}</MenuItem>)}
					</Select>
					<Select
						value={statusFilter}
						onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
						size="small"
						sx={{ fontSize: 13, borderRadius: '8px', minWidth: 130, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}
					>
						{['All Status', 'Active', 'Inactive'].map((s) => <MenuItem key={s} value={s} sx={{ fontSize: 13 }}>{s}</MenuItem>)}
					</Select>
					<Button
						startIcon={<TuneRoundedIcon />}
						sx={{ fontSize: 13, fontWeight: 500, borderRadius: '8px', border: '1px solid #e2e8f0', color: '#475569', textTransform: 'none', background: '#fff', '&:hover': { background: '#f8fafc' } }}
					>
						More Filters
					</Button>
					<Bx sx={{ flex: 1 }} />
					<Button
						startIcon={<FileDownloadOutlinedIcon />}
						sx={{ fontSize: 13, fontWeight: 500, borderRadius: '8px', border: '1px solid #e2e8f0', color: '#475569', textTransform: 'none', background: '#fff', '&:hover': { background: '#f8fafc' } }}
					>
						Export
					</Button>
				</Bx>

				{/* Table */}
				<TableContainer>
					<Table>
						<TableHead>
							<TableRow sx={{ '& th': { fontSize: 12, fontWeight: 600, color: '#94a3b8', borderBottom: '1px solid #f1f5f9', py: 1.5 } }}>
								<TableCell sx={{ pl: 3 }}>Destination</TableCell>
								<TableCell>Country</TableCell>
								<TableCell>Tours</TableCell>
								<TableCell>Status</TableCell>
								<TableCell>First Tour</TableCell>
								<TableCell align="right" sx={{ pr: 3 }}>Actions</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{paged.length === 0 && (
								<TableRow>
									<TableCell colSpan={6} align="center" sx={{ py: 6, color: '#94a3b8', fontSize: 14 }}>
										{allTours.length === 0 ? 'Loading destinations...' : 'No destinations found'}
									</TableCell>
								</TableRow>
							)}
							{paged.map((d) => (
								<TableRow key={d.key} hover sx={{ '& td': { borderBottom: '1px solid #f8fafc', py: 1.8 }, '&:last-child td': { borderBottom: 0 } }}>
									{/* Destination */}
									<TableCell sx={{ pl: 3, minWidth: 280 }}>
										<Bx sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
											<Avatar
												src={d.img ? `${REACT_APP_API_URL}/${d.img}` : undefined}
												variant="rounded"
												sx={{ width: 64, height: 48, borderRadius: '8px', flexShrink: 0, bgcolor: '#e0e7ff', color: '#4f46e5', fontSize: 18 }}
											>
												{d.displayName.charAt(0)}
											</Avatar>
											<Bx>
												<Typography sx={{ fontSize: 13, fontWeight: 600, color: '#1e293b' }}>{d.displayName}</Typography>
												<Typography sx={{ fontSize: 11, color: '#94a3b8', mt: 0.3 }}>{d.desc}</Typography>
											</Bx>
										</Bx>
									</TableCell>

									{/* Country with flag */}
									<TableCell>
										<Bx sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
											<Typography sx={{ fontSize: 20, lineHeight: 1 }}>{d.flag}</Typography>
											<Typography sx={{ fontSize: 13, color: '#475569' }}>{d.country}</Typography>
										</Bx>
									</TableCell>

									{/* Tours count */}
									<TableCell sx={{ fontSize: 13, color: '#475569' }}>{d.tourCount}</TableCell>

									{/* Status */}
									<TableCell>
										<Chip
											label={d.status}
											size="small"
											sx={{
												fontSize: 11, height: 22, fontWeight: 600,
												background: STATUS_STYLE[d.status]?.bg ?? '#f1f5f9',
												color: STATUS_STYLE[d.status]?.color ?? '#64748b',
												borderRadius: '6px',
											}}
										/>
									</TableCell>

									{/* First Tour Date */}
									<TableCell sx={{ fontSize: 13, color: '#64748b' }}>
										{d.createdAt ? formatDate(d.createdAt) : '—'}
									</TableCell>

									{/* Actions */}
									<TableCell align="right" sx={{ pr: 2 }}>
										<Bx sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 0.5 }}>
											<IconButton size="small" sx={{ color: '#94a3b8', '&:hover': { color: '#4f46e5', background: '#eef2ff' } }}>
												<VisibilityOutlinedIcon sx={{ fontSize: 17 }} />
											</IconButton>
											<IconButton size="small" sx={{ color: '#94a3b8', '&:hover': { color: '#0891b2', background: '#e0f7fa' } }}>
												<EditOutlinedIcon sx={{ fontSize: 17 }} />
											</IconButton>
											<IconButton size="small" sx={{ color: '#94a3b8', '&:hover': { color: '#dc2626', background: '#fee2e2' } }}>
												<DeleteOutlineIcon sx={{ fontSize: 17 }} />
											</IconButton>
										</Bx>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</TableContainer>

				{/* Pagination */}
				<Bx sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3, py: 2, borderTop: '1px solid #f1f5f9' }}>
					<Typography sx={{ fontSize: 12, color: '#64748b' }}>
						Showing {paged.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}–{(page - 1) * PAGE_SIZE + paged.length} of {filtered.length} destinations
					</Typography>
					<Pagination
						count={pageCount}
						page={page}
						onChange={(_, p) => setPage(p)}
						size="small"
						sx={{
							'& .MuiPaginationItem-root': { fontSize: 12, borderRadius: '6px' },
							'& .Mui-selected': { background: '#4f46e5 !important', color: '#fff' },
						}}
					/>
				</Bx>
			</Bx>
		</Bx>
	);
};

export default DestinationsPage;
