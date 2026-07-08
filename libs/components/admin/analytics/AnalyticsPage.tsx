import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
	Box, Button, MenuItem, Select, Typography,
} from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import BookmarkBorderOutlinedIcon from '@mui/icons-material/BookmarkBorderOutlined';
import ShowChartOutlinedIcon from '@mui/icons-material/ShowChartOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
// @ts-ignore
import Chart from 'chart.js/auto';
import { useQuery } from '@apollo/client';
import {
	GET_ALL_MEMBERS_BY_ADMIN,
	GET_ALL_TOURS_BY_ADMIN,
	GET_ALL_BOOKINGS_BY_ADMIN,
} from '../../../../apollo/admin/query';

const Bx = Box as any;

// ── Static data (no backend support) ─────────────────────────────────────────

const COUNTRIES = [
	{ name: 'United States',  pct: 20.6, color: '#7c3aed' },
	{ name: 'United Kingdom', pct: 18.7, color: '#059669' },
	{ name: 'Canada',         pct: 9.5,  color: '#d97706' },
	{ name: 'Australia',      pct: 7.6,  color: '#0284c7' },
	{ name: 'Germany',        pct: 6.4,  color: '#dc2626' },
];

const PERIOD_OPTIONS = ['Last 30 Days', 'Last 7 Days', 'Last 90 Days', 'This Year'];

// ── Helpers ───────────────────────────────────────────────────────────────────

function buildWeeklyChart(members: any[], numWeeks = 8) {
	const now = new Date();
	const labels: string[] = [];
	const data: number[] = [];

	for (let i = numWeeks - 1; i >= 0; i--) {
		const weekStart = new Date(now);
		weekStart.setDate(now.getDate() - i * 7);
		weekStart.setHours(0, 0, 0, 0);
		const weekEnd = new Date(weekStart);
		weekEnd.setDate(weekStart.getDate() + 7);

		const label = weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
		const count = members.filter((m) => {
			const d = new Date(m.createdAt);
			return d >= weekStart && d < weekEnd;
		}).length;

		labels.push(label);
		data.push(count);
	}
	return { labels, data };
}

// ── Visitors chart ─────────────────────────────────────────────────────────────

interface VisitorsChartProps { labels: string[]; data: number[] }

const VisitorsChart = ({ labels, data }: VisitorsChartProps) => {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const chartRef  = useRef<Chart | null>(null);

	useEffect(() => {
		if (!canvasRef.current) return;
		if (chartRef.current) chartRef.current.destroy();
		chartRef.current = new Chart(canvasRef.current, {
			type: 'line',
			data: {
				labels,
				datasets: [{
					label: 'New Members',
					data,
					borderColor: '#7c3aed',
					backgroundColor: 'rgba(124,58,237,0.08)',
					borderWidth: 2,
					pointRadius: 3,
					pointBackgroundColor: '#7c3aed',
					tension: 0.4,
					fill: true,
				}],
			},
			options: {
				responsive: true,
				maintainAspectRatio: false,
				plugins: {
					legend: { display: false },
					tooltip: {
						backgroundColor: '#1e293b',
						titleColor: '#f8fafc',
						bodyColor: '#cbd5e1',
						padding: 10,
						cornerRadius: 8,
					},
				},
				scales: {
					x: {
						grid: { display: false, drawBorder: false },
						ticks: { color: '#94a3b8', font: { size: 11 }, maxRotation: 0 },
					},
					y: {
						grid: { color: '#f1f5f9', drawBorder: false },
						ticks: {
							color: '#94a3b8',
							font: { size: 11 },
							callback: (val: any) => (Number(val) >= 1000 ? `${(Number(val) / 1000).toFixed(0)}k` : val),
						},
					},
				},
			},
		});
		return () => { chartRef.current?.destroy(); };
	}, [labels, data]);

	return <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />;
};

// ── Component ────────────────────────────────────────────────────────────────

const AnalyticsPage = () => {
	const [period, setPeriod] = useState('Last 30 Days');

	const { data: membersRes } = useQuery(GET_ALL_MEMBERS_BY_ADMIN, {
		variables: { input: { page: 1, limit: 200 } },
	});
	const { data: toursRes } = useQuery(GET_ALL_TOURS_BY_ADMIN, {
		variables: { input: { page: 1, limit: 200 } },
	});
	const { data: bookingsRes } = useQuery(GET_ALL_BOOKINGS_BY_ADMIN);

	const allMembers: any[] = membersRes?.getAllMembersByAdmin?.list ?? [];
	const allTours: any[]   = toursRes?.getAllToursByAdmin?.list ?? [];
	const allBookings: any[] = bookingsRes?.getAllBookings ?? [];

	const totalMembers  = membersRes?.getAllMembersByAdmin?.metaCounter?.total ?? 0;
	const totalPageViews = allTours.reduce((sum: number, t: any) => sum + (t.tourViews ?? 0), 0);
	const totalBookings  = allBookings.length;
	const conversionRate = totalMembers > 0
		? `${((totalBookings / totalMembers) * 100).toFixed(1)}%`
		: '0.0%';

	const stats = [
		{ label: 'Total Visitors',  value: totalMembers.toLocaleString(),    icon: <PeopleOutlinedIcon />,        bg: '#ede9fe', color: '#7c3aed' },
		{ label: 'Page Views',      value: totalPageViews.toLocaleString(),  icon: <VisibilityOutlinedIcon />,    bg: '#d1fae5', color: '#059669' },
		{ label: 'Bookings',        value: totalBookings.toLocaleString(),   icon: <BookmarkBorderOutlinedIcon />, bg: '#fef3c7', color: '#d97706' },
		{ label: 'Conversion Rate', value: conversionRate,                   icon: <ShowChartOutlinedIcon />,     bg: '#e0f2fe', color: '#0284c7' },
	];

	const { labels: chartLabels, data: chartData } = useMemo(
		() => buildWeeklyChart(allMembers, 8),
		[allMembers],
	);

	return (
		<Bx className="adDashboard">
			{/* Header */}
			<Bx className="adHeader">
				<Bx>
					<Typography className="adPageTitle">Analytics</Typography>
					<Typography className="adPageSub">Platform insights based on members, tours and bookings.</Typography>
				</Bx>
				<Bx sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
					<Select value={period} onChange={(e) => setPeriod(e.target.value)} size="small"
						sx={{ fontSize: 13, borderRadius: '8px', minWidth: 145, background: '#fff', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}>
						{PERIOD_OPTIONS.map((p) => <MenuItem key={p} value={p} sx={{ fontSize: 13 }}>{p}</MenuItem>)}
					</Select>
					<Button startIcon={<FileDownloadOutlinedIcon />}
						sx={{ fontSize: 13, fontWeight: 500, borderRadius: '8px', border: '1px solid #e2e8f0', color: '#475569', textTransform: 'none', background: '#fff', '&:hover': { background: '#f8fafc' } }}>
						Export
					</Button>
				</Bx>
			</Bx>

			{/* Stats */}
			<Bx className="adStatsRow" sx={{ gridTemplateColumns: 'repeat(4, 1fr)', mb: 2.5 }}>
				{stats.map((s) => (
					<Bx key={s.label} className="adStatCard">
						<Bx className="adStatIcon" sx={{ background: s.bg, color: s.color }}>{s.icon}</Bx>
						<Bx className="adStatInfo">
							<Typography className="adStatLabel">{s.label}</Typography>
							<Typography className="adStatValue">{s.value}</Typography>
							<Bx sx={{ display: 'flex', alignItems: 'center', gap: '3px', mt: '2px' }}>
								<TrendingUpIcon sx={{ fontSize: 13, color: '#16a34a' }} />
								<span className="adStatChangeSub"> from real data</span>
							</Bx>
						</Bx>
					</Bx>
				))}
			</Bx>

			{/* Charts row */}
			<Bx sx={{ display: 'flex', gap: 2.5 }}>
				{/* Members Over Time chart */}
				<Bx className="adCard" sx={{ flex: 1, p: 0, overflow: 'hidden' }}>
					<Bx sx={{ px: 2.5, py: 2, borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
						<Bx>
							<Typography sx={{ fontSize: 14, fontWeight: 700, color: '#1e293b' }}>New Members Over Time</Typography>
							<Typography sx={{ fontSize: 12, color: '#94a3b8', mt: 0.3 }}>Weekly new registrations</Typography>
						</Bx>
						<Bx sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
							<Bx sx={{ width: 10, height: 10, borderRadius: '50%', background: '#7c3aed' }} />
							<Typography sx={{ fontSize: 12, color: '#64748b' }}>New Members</Typography>
						</Bx>
					</Bx>
					<Bx sx={{ height: 260, px: 2.5, py: 2 }}>
						<VisitorsChart labels={chartLabels} data={chartData} />
					</Bx>
				</Bx>

				{/* Top Countries (static) */}
				<Bx className="adCard" sx={{ width: 320, flexShrink: 0, p: 0, overflow: 'hidden' }}>
					<Bx sx={{ px: 2.5, py: 2, borderBottom: '1px solid #f1f5f9' }}>
						<Typography sx={{ fontSize: 14, fontWeight: 700, color: '#1e293b' }}>Top Countries</Typography>
						<Typography sx={{ fontSize: 12, color: '#94a3b8', mt: 0.3 }}>Visitors by country</Typography>
					</Bx>
					<Bx sx={{ px: 2.5, py: 2, display: 'flex', flexDirection: 'column', gap: 2.2 }}>
						{COUNTRIES.map((c) => (
							<Bx key={c.name}>
								<Bx sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.8 }}>
									<Typography sx={{ fontSize: 13, fontWeight: 500, color: '#334155' }}>{c.name}</Typography>
									<Typography sx={{ fontSize: 13, fontWeight: 700, color: c.color }}>{c.pct}%</Typography>
								</Bx>
								<Bx sx={{ height: 7, borderRadius: 4, background: '#f1f5f9', overflow: 'hidden' }}>
									<Bx sx={{
										height: '100%',
										width: `${(c.pct / COUNTRIES[0].pct) * 100}%`,
										background: c.color,
										borderRadius: 4,
									}} />
								</Bx>
							</Bx>
						))}
					</Bx>
					<Bx sx={{ borderTop: '1px solid #f1f5f9', mx: 2.5, py: 2 }}>
						<Bx sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
							<Typography sx={{ fontSize: 12, color: '#94a3b8' }}>Shown countries</Typography>
							<Typography sx={{ fontSize: 12, fontWeight: 600, color: '#1e293b' }}>Top 5</Typography>
						</Bx>
						<Bx sx={{ display: 'flex', justifyContent: 'space-between' }}>
							<Typography sx={{ fontSize: 12, color: '#94a3b8' }}>Coverage</Typography>
							<Typography sx={{ fontSize: 12, fontWeight: 600, color: '#1e293b' }}>
								{COUNTRIES.reduce((a, c) => a + c.pct, 0).toFixed(1)}%
							</Typography>
						</Bx>
					</Bx>
				</Bx>
			</Bx>
		</Bx>
	);
};

export default AnalyticsPage;
