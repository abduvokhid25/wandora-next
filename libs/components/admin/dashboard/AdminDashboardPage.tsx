import React, { useEffect, useRef } from 'react';
import { Box, Grid, Typography, Avatar, Chip, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import AttachMoneyRoundedIcon from '@mui/icons-material/AttachMoneyRounded';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
// @ts-ignore
import Chart from 'chart.js/auto';
const Bx = Box as any;
import { useQuery } from '@apollo/client';
import {
	GET_ALL_MEMBERS_BY_ADMIN,
	GET_ALL_TOURS_BY_ADMIN,
	GET_ALL_BOOKINGS_BY_ADMIN,
	GET_ALL_REVIEWS_BY_ADMIN,
} from '../../../../apollo/admin/query';

// ── Static / no-backend data ─────────────────────────────────────────────────

const PLATFORM_STATS = [
	{ label: 'Total Visitors', value: '125,430', change: '+16.4%' },
	{ label: 'Page Views', value: '336,820', change: '+21.3%' },
	{ label: 'Unique Visitors', value: '98,210', change: '+15.7%' },
	{ label: 'Conversion Rate', value: '3.42%', change: '+6.7%' },
];

const TOP_COUNTRIES = [
	{ name: 'United States', pct: 36.4 },
	{ name: 'United Kingdom', pct: 18.7 },
	{ name: 'Canada', pct: 9.3 },
	{ name: 'Australia', pct: 7.8 },
	{ name: 'Germany', pct: 6.4 },
];

const STATUS_COLOR: Record<string, string> = {
	CONFIRMED: '#16a34a',
	PENDING: '#d97706',
	CANCELLED: '#dc2626',
	COMPLETED: '#4f46e5',
};

const STATUS_BG: Record<string, string> = {
	CONFIRMED: '#dcfce7',
	PENDING: '#fef3c7',
	CANCELLED: '#fee2e2',
	COMPLETED: '#eef2ff',
};

const STATUS_LABEL: Record<string, string> = {
	CONFIRMED: 'Confirmed',
	PENDING: 'Pending',
	CANCELLED: 'Cancelled',
	COMPLETED: 'Completed',
};

// ── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(dateStr: string) {
	return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function formatMoney(amount: number) {
	return `$${amount.toLocaleString()}`;
}

// ── Component ────────────────────────────────────────────────────────────────

const AdminDashboardPage = () => {
	const revenueRef = useRef<HTMLCanvasElement>(null);
	const donutRef = useRef<HTMLCanvasElement>(null);
	const analyticsRef = useRef<HTMLCanvasElement>(null);
	const revenueChart = useRef<Chart | null>(null);
	const donutChart = useRef<Chart | null>(null);
	const analyticsChart = useRef<Chart | null>(null);

	const { data: membersRes } = useQuery(GET_ALL_MEMBERS_BY_ADMIN, {
		variables: { input: { page: 1, limit: 5 } },
	});
	const { data: toursRes } = useQuery(GET_ALL_TOURS_BY_ADMIN, {
		variables: { input: { page: 1, limit: 5 } },
	});
	const { data: bookingsRes } = useQuery(GET_ALL_BOOKINGS_BY_ADMIN);
	const { data: reviewsRes } = useQuery(GET_ALL_REVIEWS_BY_ADMIN, {
		variables: { input: { page: 1, limit: 2 } },
	});

	// ── Derived data ──────────────────────────────────────────────────────────

	const allBookings: any[] = bookingsRes?.getAllBookings ?? [];
	const totalRevenue = allBookings.reduce((sum: number, b: any) => sum + (b.totalAmount ?? 0), 0);
	const totalBookings = allBookings.length;
	const totalMembers = membersRes?.getAllMembersByAdmin?.metaCounter?.total ?? 0;
	const totalTours = toursRes?.getAllToursByAdmin?.metaCounter?.total ?? 0;

	const recentBookings = [...allBookings]
		.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
		.slice(0, 4);

	const topTours = toursRes?.getAllToursByAdmin?.list ?? [];
	const newMembers = membersRes?.getAllMembersByAdmin?.list ?? [];
	const recentReviews = reviewsRes?.getAllReviewsByAdmin?.list ?? [];

	const confirmedCount = allBookings.filter((b: any) => b.bookingStatus === 'CONFIRMED').length;
	const pendingCount = allBookings.filter((b: any) => b.bookingStatus === 'PENDING').length;
	const cancelledCount = allBookings.filter((b: any) => b.bookingStatus === 'CANCELLED').length;
	const completedCount = allBookings.filter((b: any) => b.bookingStatus === 'COMPLETED').length;

	const stats = [
		{ label: 'Total Revenue', value: formatMoney(totalRevenue), change: '+18.6%', icon: <AttachMoneyRoundedIcon />, bg: '#eef2ff', color: '#4f46e5' },
		{ label: 'Total Bookings', value: totalBookings.toLocaleString(), change: '+12.4%', icon: <CalendarMonthOutlinedIcon />, bg: '#e0f7fa', color: '#0891b2' },
		{ label: 'Total Members', value: totalMembers.toLocaleString(), change: '+9.7%', icon: <PeopleAltOutlinedIcon />, bg: '#f3e8ff', color: '#7c3aed' },
		{ label: 'Total Destinations', value: '30', change: '+3.3%', icon: <LocationOnOutlinedIcon />, bg: '#fef3c7', color: '#d97706' },
		{ label: 'Total Tours', value: totalTours.toLocaleString(), change: '+15.2%', icon: <MapOutlinedIcon />, bg: '#fee2e2', color: '#dc2626' },
	];

	// ── Charts ────────────────────────────────────────────────────────────────

	useEffect(() => {
		if (revenueRef.current) {
			revenueChart.current?.destroy();
			revenueChart.current = new Chart(revenueRef.current, {
				type: 'line',
				data: {
					labels: ['May 12', 'May 13', 'May 14', 'May 15', 'May 16', 'May 17', 'May 18'],
					datasets: [{
						label: 'Revenue',
						data: [10000, 15400, 13200, 16420, 12800, 17000, 13900],
						borderColor: '#4f46e5',
						backgroundColor: 'rgba(79,70,229,0.08)',
						tension: 0.45,
						fill: true,
						pointBackgroundColor: '#4f46e5',
						pointRadius: 4,
						pointHoverRadius: 6,
					}],
				},
				options: {
					responsive: true,
					maintainAspectRatio: false,
					plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx: any) => ` $${ctx.parsed.y.toLocaleString()}` } } },
					scales: {
						y: { ticks: { callback: (v: any) => `$${Number(v) / 1000}k`, font: { size: 11 } }, grid: { color: '#f1f5f9' } },
						x: { ticks: { font: { size: 11 } }, grid: { display: false } },
					},
				},
			});
		}

		if (analyticsRef.current) {
			analyticsChart.current?.destroy();
			analyticsChart.current = new Chart(analyticsRef.current, {
				type: 'line',
				data: {
					labels: ['Apr 19', 'Apr 23', 'Apr 27', 'May 1', 'May 5', 'May 9', 'May 13', 'May 17'],
					datasets: [{
						label: 'Visitors',
						data: [18000, 22000, 19500, 26000, 24000, 28000, 31000, 29000],
						borderColor: '#4f46e5',
						backgroundColor: 'rgba(79,70,229,0.06)',
						tension: 0.45,
						fill: true,
						pointRadius: 0,
					}],
				},
				options: {
					responsive: true,
					maintainAspectRatio: false,
					plugins: { legend: { display: false } },
					scales: {
						y: { ticks: { callback: (v: any) => `${Number(v) / 1000}k`, font: { size: 11 } }, grid: { color: '#f1f5f9' } },
						x: { ticks: { font: { size: 11 } }, grid: { display: false } },
					},
				},
			});
		}

		return () => {
			revenueChart.current?.destroy();
			analyticsChart.current?.destroy();
		};
	}, []);

	// Donut chart re-renders when booking data arrives
	useEffect(() => {
		if (donutRef.current) {
			donutChart.current?.destroy();
			donutChart.current = new Chart(donutRef.current, {
				type: 'doughnut',
				data: {
					labels: ['Confirmed', 'Pending', 'Cancelled', 'Completed'],
					datasets: [{
						data: [confirmedCount, pendingCount, cancelledCount, completedCount],
						backgroundColor: ['#4ade80', '#fb923c', '#f87171', '#60a5fa'],
						borderWidth: 0,
						hoverOffset: 4,
					}],
				},
				options: {
					responsive: true,
					maintainAspectRatio: false,
					cutout: '70%',
					plugins: { legend: { display: false } },
				},
			});
		}
		return () => { donutChart.current?.destroy(); };
	}, [confirmedCount, pendingCount, cancelledCount, completedCount]);

	// ── Render ────────────────────────────────────────────────────────────────

	return (
		<Bx className="adDashboard">
			{/* ── Header ── */}
			<Bx className="adHeader">
				<Bx>
					<Typography className="adPageTitle">Dashboard</Typography>
					<Typography className="adPageSub">Welcome back, Admin! Here&apos;s what&apos;s happening with your platform today.</Typography>
				</Bx>
				<Bx className="adDateBadge">
					<CalendarMonthOutlinedIcon fontSize="small" />
					<span>{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
				</Bx>
			</Bx>

			{/* ── Stats ── */}
			<Bx className="adStatsRow">
				{stats.map((s) => (
					<Bx key={s.label} className="adStatCard">
						<Bx className="adStatIcon" sx={{ background: s.bg, color: s.color }}>
							{s.icon}
						</Bx>
						<Bx className="adStatInfo">
							<Typography className="adStatLabel">{s.label}</Typography>
							<Typography className="adStatValue">{s.value}</Typography>
							<Bx className="adStatChange">
								<TrendingUpIcon sx={{ fontSize: 13, color: '#16a34a', mr: '3px' }} />
								<span>{s.change}</span>
								<span className="adStatChangeSub"> vs last 7 days</span>
							</Bx>
						</Bx>
					</Bx>
				))}
			</Bx>

			{/* ── Middle row ── */}
			<Grid container spacing={2.5} sx={{ mb: 2.5 }}>
				{/* Revenue chart */}
				<Grid item xs={12} md={5}>
					<Bx className="adCard">
						<Bx className="adCardHeader">
							<Typography className="adCardTitle">Revenue Overview</Typography>
							<Bx className="adCardBadge">Last 7 Days</Bx>
						</Bx>
						<Bx sx={{ height: 220, position: 'relative' }}>
							<canvas ref={revenueRef} />
						</Bx>
					</Bx>
				</Grid>

				{/* Bookings donut */}
				<Grid item xs={12} md={3.5}>
					<Bx className="adCard">
						<Bx className="adCardHeader">
							<Typography className="adCardTitle">Bookings by Status</Typography>
						</Bx>
						<Bx sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
							<Bx sx={{ position: 'relative', width: 140, height: 140, flexShrink: 0 }}>
								<canvas ref={donutRef} />
								<Bx className="adDonutCenter">
									<Typography sx={{ fontSize: 22, fontWeight: 700, color: '#111' }}>{totalBookings.toLocaleString()}</Typography>
									<Typography sx={{ fontSize: 11, color: '#94a3b8' }}>Total</Typography>
								</Bx>
							</Bx>
							<Bx className="adDonutLegend">
								{[
									{ label: 'Confirmed', val: confirmedCount, color: '#4ade80' },
									{ label: 'Pending', val: pendingCount, color: '#fb923c' },
									{ label: 'Cancelled', val: cancelledCount, color: '#f87171' },
									{ label: 'Completed', val: completedCount, color: '#60a5fa' },
								].map((item) => (
									<Bx key={item.label} className="adLegendRow">
										<Bx className="adLegendDot" sx={{ background: item.color }} />
										<Bx>
											<Typography sx={{ fontSize: 12, fontWeight: 600, color: '#1e293b' }}>{item.label}</Typography>
											<Typography sx={{ fontSize: 11, color: '#64748b' }}>
												{item.val}
												{totalBookings > 0 ? ` (${((item.val / totalBookings) * 100).toFixed(1)}%)` : ''}
											</Typography>
										</Bx>
									</Bx>
								))}
							</Bx>
						</Bx>
					</Bx>
				</Grid>

				{/* Recent Bookings */}
				<Grid item xs={12} md={3.5}>
					<Bx className="adCard" sx={{ height: '100%' }}>
						<Bx className="adCardHeader">
							<Typography className="adCardTitle">Recent Bookings</Typography>
							<Typography className="adViewAll">View All</Typography>
						</Bx>
						<Bx className="adRecentList">
							{recentBookings.map((b: any, i: number) => (
								<Bx key={b._id ?? i} className="adRecentItem">
									<Avatar
										src={b.tourData?.tourImages?.[0] ? `${process.env.REACT_APP_API_URL ?? ''}/${b.tourData.tourImages[0]}` : undefined}
										variant="rounded"
										sx={{ width: 40, height: 40 }}
									/>
									<Bx sx={{ flex: 1, minWidth: 0 }}>
										<Typography className="adRecentName">{b.tourData?.tourTitle ?? 'Unknown Tour'}</Typography>
										<Typography className="adRecentSub">
											{b.travelDate ? formatDate(b.travelDate) : '—'} · {b.guestCount} {b.guestCount === 1 ? 'Person' : 'People'}
										</Typography>
									</Bx>
									<Bx sx={{ textAlign: 'right' }}>
										<Typography className="adRecentPrice">{formatMoney(b.totalAmount)}</Typography>
										<Chip
											label={STATUS_LABEL[b.bookingStatus] ?? b.bookingStatus}
											size="small"
											sx={{
												fontSize: 10,
												height: 18,
												background: STATUS_BG[b.bookingStatus] ?? '#f1f5f9',
												color: STATUS_COLOR[b.bookingStatus] ?? '#475569',
												fontWeight: 600,
											}}
										/>
									</Bx>
								</Bx>
							))}
							{recentBookings.length === 0 && (
								<Typography sx={{ fontSize: 13, color: '#94a3b8', textAlign: 'center', py: 2 }}>No bookings yet</Typography>
							)}
						</Bx>
					</Bx>
				</Grid>
			</Grid>

			{/* ── Bottom row ── */}
			<Grid container spacing={2.5} sx={{ mb: 2.5 }}>
				{/* Top tours table */}
				<Grid item xs={12} md={5}>
					<Bx className="adCard">
						<Bx className="adCardHeader">
							<Typography className="adCardTitle">Top Selling Tours</Typography>
							<Typography className="adViewAll">View All</Typography>
						</Bx>
						<Table size="small">
							<TableHead>
								<TableRow>
									<TableCell sx={{ color: '#94a3b8', fontSize: 11, fontWeight: 600 }}>Tour</TableCell>
									<TableCell align="right" sx={{ color: '#94a3b8', fontSize: 11, fontWeight: 600 }}>Views</TableCell>
									<TableCell align="right" sx={{ color: '#94a3b8', fontSize: 11, fontWeight: 600 }}>Price</TableCell>
									<TableCell align="right" sx={{ color: '#94a3b8', fontSize: 11, fontWeight: 600 }}>Rating</TableCell>
								</TableRow>
							</TableHead>
							<TableBody>
								{topTours.map((t: any, i: number) => (
									<TableRow key={t._id ?? i} sx={{ '& td': { border: 0, py: 1 } }}>
										<TableCell>
											<Bx sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
												<Avatar
													src={t.tourImages?.[0] ? `${process.env.REACT_APP_API_URL ?? ''}/${t.tourImages[0]}` : undefined}
													variant="rounded"
													sx={{ width: 32, height: 32 }}
												/>
												<Typography sx={{ fontSize: 12, fontWeight: 500, color: '#1e293b' }}>{t.tourTitle}</Typography>
											</Bx>
										</TableCell>
										<TableCell align="right" sx={{ fontSize: 12, color: '#475569' }}>{t.tourViews ?? 0}</TableCell>
										<TableCell align="right" sx={{ fontSize: 12, color: '#475569' }}>{formatMoney(t.tourPrice ?? 0)}</TableCell>
										<TableCell align="right">
											<Bx sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 0.3 }}>
												<StarRoundedIcon sx={{ fontSize: 13, color: '#f59e0b' }} />
												<Typography sx={{ fontSize: 12, color: '#475569' }}>{(t.tourRating ?? 0).toFixed(1)}</Typography>
											</Bx>
										</TableCell>
									</TableRow>
								))}
								{topTours.length === 0 && (
									<TableRow>
										<TableCell colSpan={4} align="center" sx={{ color: '#94a3b8', fontSize: 13 }}>No tours yet</TableCell>
									</TableRow>
								)}
							</TableBody>
						</Table>
					</Bx>
				</Grid>

				{/* New members table */}
				<Grid item xs={12} md={4.5}>
					<Bx className="adCard">
						<Bx className="adCardHeader">
							<Typography className="adCardTitle">New Members</Typography>
							<Typography className="adViewAll">View All</Typography>
						</Bx>
						<Table size="small">
							<TableHead>
								<TableRow>
									<TableCell sx={{ color: '#94a3b8', fontSize: 11, fontWeight: 600 }}>Member</TableCell>
									<TableCell sx={{ color: '#94a3b8', fontSize: 11, fontWeight: 600 }}>Phone</TableCell>
									<TableCell align="right" sx={{ color: '#94a3b8', fontSize: 11, fontWeight: 600 }}>Joined At</TableCell>
								</TableRow>
							</TableHead>
							<TableBody>
								{newMembers.map((m: any, i: number) => (
									<TableRow key={m._id ?? i} sx={{ '& td': { border: 0, py: 0.8 } }}>
										<TableCell>
											<Bx sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
												<Avatar
													src={m.memberImage ? `${process.env.REACT_APP_API_URL ?? ''}/${m.memberImage}` : undefined}
													sx={{ width: 28, height: 28, fontSize: 12, bgcolor: '#e0e7ff', color: '#4f46e5' }}
												>
													{(m.memberFullName ?? m.memberNick ?? '?').charAt(0).toUpperCase()}
												</Avatar>
												<Typography sx={{ fontSize: 12, fontWeight: 500, color: '#1e293b' }}>
													{m.memberFullName ?? m.memberNick}
												</Typography>
											</Bx>
										</TableCell>
										<TableCell sx={{ fontSize: 11, color: '#64748b' }}>{m.memberPhone ?? '—'}</TableCell>
										<TableCell align="right" sx={{ fontSize: 11, color: '#64748b' }}>
											{m.createdAt ? formatDate(m.createdAt) : '—'}
										</TableCell>
									</TableRow>
								))}
								{newMembers.length === 0 && (
									<TableRow>
										<TableCell colSpan={3} align="center" sx={{ color: '#94a3b8', fontSize: 13 }}>No members yet</TableCell>
									</TableRow>
								)}
							</TableBody>
						</Table>
					</Bx>
				</Grid>

				{/* Recent reviews */}
				<Grid item xs={12} md={2.5}>
					<Bx className="adCard" sx={{ height: '100%' }}>
						<Bx className="adCardHeader">
							<Typography className="adCardTitle">Recent Reviews</Typography>
							<Typography className="adViewAll">View All</Typography>
						</Bx>
						<Bx sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
							{recentReviews.map((r: any, i: number) => (
								<Bx key={r._id ?? i} className="adReviewItem">
									<Bx sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
										<Avatar
											src={r.memberData?.memberImage ? `${process.env.REACT_APP_API_URL ?? ''}/${r.memberData.memberImage}` : '/img/profile/defaultUser.svg'}
											sx={{ width: 32, height: 32 }}
										/>
										<Bx sx={{ flex: 1, minWidth: 0 }}>
											<Typography sx={{ fontSize: 12, fontWeight: 600, color: '#1e293b' }}>
												{r.memberData?.memberFullName ?? r.memberData?.memberNick ?? 'Anonymous'}
											</Typography>
											<Typography sx={{ fontSize: 10, color: '#94a3b8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
												{r.tourData?.tourTitle ?? 'Unknown Tour'}
												{r.createdAt ? ` · ${formatDate(r.createdAt)}` : ''}
											</Typography>
										</Bx>
										<Typography sx={{ fontSize: 14, fontWeight: 700, color: '#1e293b' }}>{(r.reviewRating ?? 0).toFixed(1)}</Typography>
									</Bx>
									<Bx sx={{ display: 'flex', mb: 0.5 }}>
										{Array.from({ length: 5 }).map((_, j) => (
											<StarRoundedIcon key={j} sx={{ fontSize: 13, color: j < Math.floor(r.reviewRating ?? 0) ? '#f59e0b' : '#e2e8f0' }} />
										))}
									</Bx>
									<Typography sx={{ fontSize: 11, color: '#64748b', lineHeight: 1.5 }}>{r.reviewContent}</Typography>
								</Bx>
							))}
							{recentReviews.length === 0 && (
								<Typography sx={{ fontSize: 13, color: '#94a3b8', textAlign: 'center', py: 2 }}>No reviews yet</Typography>
							)}
						</Bx>
					</Bx>
				</Grid>
			</Grid>

			{/* ── Platform Analytics ── */}
			<Bx className="adCard">
				<Bx className="adCardHeader" sx={{ mb: 2 }}>
					<Typography className="adCardTitle">Platform Analytics</Typography>
					<Bx className="adCardBadge">Last 30 Days</Bx>
				</Bx>
				<Grid container spacing={2.5}>
					{/* Mini stats */}
					<Grid item xs={12} md={3}>
						<Bx sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
							{PLATFORM_STATS.map((s) => (
								<Bx key={s.label} className="adPlatformStat">
									<Typography className="adStatLabel">{s.label}</Typography>
									<Bx sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
										<Typography sx={{ fontSize: 20, fontWeight: 700, color: '#1e293b' }}>{s.value}</Typography>
										<Chip
											label={s.change}
											size="small"
											icon={<TrendingUpIcon style={{ fontSize: 11, color: '#16a34a' }} />}
											sx={{ fontSize: 10, height: 20, background: '#dcfce7', color: '#16a34a', fontWeight: 600 }}
										/>
									</Bx>
								</Bx>
							))}
						</Bx>
					</Grid>

					{/* Analytics line chart */}
					<Grid item xs={12} md={6}>
						<Bx sx={{ height: 200, position: 'relative' }}>
							<canvas ref={analyticsRef} />
						</Bx>
					</Grid>

					{/* Top countries */}
					<Grid item xs={12} md={3}>
						<Typography sx={{ fontSize: 13, fontWeight: 600, color: '#1e293b', mb: 1.5 }}>Top Countries</Typography>
						<Bx sx={{ display: 'flex', flexDirection: 'column', gap: 1.2 }}>
							{TOP_COUNTRIES.map((c) => (
								<Bx key={c.name}>
									<Bx sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.4 }}>
										<Typography sx={{ fontSize: 12, color: '#475569' }}>{c.name}</Typography>
										<Typography sx={{ fontSize: 12, fontWeight: 600, color: '#1e293b' }}>{c.pct}%</Typography>
									</Bx>
									<Bx className="adProgressBar">
										<Bx className="adProgressFill" sx={{ width: `${c.pct}%` }} />
									</Bx>
								</Bx>
							))}
						</Bx>
					</Grid>
				</Grid>
			</Bx>
		</Bx>
	);
};

export default AdminDashboardPage;
