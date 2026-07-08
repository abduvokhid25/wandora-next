import React, { useState } from 'react';
import {
	Box, Button, Chip, IconButton, Table, TableBody, TableCell,
	TableContainer, TableHead, TableRow, Typography,
} from '@mui/material';
import AttachMoneyOutlinedIcon from '@mui/icons-material/AttachMoneyOutlined';
import BookmarkBorderOutlinedIcon from '@mui/icons-material/BookmarkBorderOutlined';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import PictureAsPdfOutlinedIcon from '@mui/icons-material/PictureAsPdfOutlined';
import TableChartOutlinedIcon from '@mui/icons-material/TableChartOutlined';
import AutorenewOutlinedIcon from '@mui/icons-material/AutorenewOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import { useQuery } from '@apollo/client';
import {
	GET_ALL_BOOKINGS_BY_ADMIN,
	GET_ALL_MEMBERS_BY_ADMIN,
	GET_ALL_TOURS_BY_ADMIN,
} from '../../../../apollo/admin/query';

const Bx = Box as any;

// ── Report type definitions ───────────────────────────────────────────────────

const REPORT_TYPES = [
	{
		key: 'revenue',
		title: 'Revenue Report',
		desc: 'See revenue and earnings analytics for all bookings.',
		icon: <AttachMoneyOutlinedIcon sx={{ fontSize: 24 }} />,
		bg: '#ede9fe', color: '#7c3aed',
	},
	{
		key: 'bookings',
		title: 'Bookings Report',
		desc: 'See all bookings and their statuses, trends, and patterns.',
		icon: <BookmarkBorderOutlinedIcon sx={{ fontSize: 24 }} />,
		bg: '#d1fae5', color: '#059669',
	},
	{
		key: 'users',
		title: 'Users Report',
		desc: 'See users and signup trends, activity metrics.',
		icon: <PeopleOutlinedIcon sx={{ fontSize: 24 }} />,
		bg: '#fef3c7', color: '#d97706',
	},
	{
		key: 'tours',
		title: 'Tours Report',
		desc: 'See tour performance, views, bookings and revenues.',
		icon: <MapOutlinedIcon sx={{ fontSize: 24 }} />,
		bg: '#e0f2fe', color: '#0284c7',
	},
];

const FORMAT_STYLE: Record<string, { bg: string; color: string }> = {
	CSV: { bg: '#d1fae5', color: '#059669' },
};

// ── CSV helper ────────────────────────────────────────────────────────────────

function escapeCsv(value: any): string {
	const str = String(value ?? '');
	if (str.includes(',') || str.includes('"') || str.includes('\n')) {
		return `"${str.replace(/"/g, '""')}"`;
	}
	return str;
}

function downloadCsv(filename: string, rows: any[][]) {
	const csv = rows.map((r) => r.map(escapeCsv).join(',')).join('\n');
	const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
	const url = URL.createObjectURL(blob);
	const a = document.createElement('a');
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();
	document.body.removeChild(a);
	URL.revokeObjectURL(url);
}

function formatDate(iso: string) {
	return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

// ── Generated report entry ────────────────────────────────────────────────────

interface GeneratedEntry {
	name: string;
	type: string;
	range: string;
	generatedAt: string;
	format: 'CSV';
	rows: any[][];
}

// ── Component ────────────────────────────────────────────────────────────────

const ReportsPage = () => {
	const [generating, setGenerating] = useState<string | null>(null);
	const [generated, setGenerated] = useState<GeneratedEntry[]>([]);

	const { data: bookingsRes } = useQuery(GET_ALL_BOOKINGS_BY_ADMIN);
	const { data: membersRes }  = useQuery(GET_ALL_MEMBERS_BY_ADMIN, { variables: { input: { page: 1, limit: 500 } } });
	const { data: toursRes }    = useQuery(GET_ALL_TOURS_BY_ADMIN,   { variables: { input: { page: 1, limit: 500 } } });

	const allBookings: any[] = bookingsRes?.getAllBookings ?? [];
	const allMembers: any[]  = membersRes?.getAllMembersByAdmin?.list ?? [];
	const allTours: any[]    = toursRes?.getAllToursByAdmin?.list ?? [];

	const buildRows = (key: string): any[][] => {
		switch (key) {
			case 'revenue':
				return [
					['Booking ID', 'Tour', 'Amount ($)', 'Payment Status', 'Booking Status', 'Travel Date', 'Booked At'],
					...allBookings.map((b) => [
						b._id,
						b.tourData?.tourTitle ?? 'N/A',
						b.totalAmount,
						b.paymentStatus,
						b.bookingStatus,
						b.travelDate ? formatDate(b.travelDate) : '',
						b.createdAt  ? formatDate(b.createdAt)  : '',
					]),
				];
			case 'bookings':
				return [
					['Booking ID', 'Customer', 'Tour', 'Destination', 'Guests', 'Travel Date', 'Status', 'Booked At'],
					...allBookings.map((b) => [
						b._id,
						b.memberData?.memberFullName ?? b.memberData?.memberNick ?? 'N/A',
						b.tourData?.tourTitle ?? 'N/A',
						b.tourData?.tourDestination ?? 'N/A',
						b.guestCount,
						b.travelDate ? formatDate(b.travelDate) : '',
						b.bookingStatus,
						b.createdAt  ? formatDate(b.createdAt)  : '',
					]),
				];
			case 'users':
				return [
					['Member ID', 'Nick', 'Full Name', 'Phone', 'Type', 'Status', 'Tours', 'Joined At'],
					...allMembers.map((m) => [
						m._id,
						m.memberNick,
						m.memberFullName ?? '',
						m.memberPhone ?? '',
						m.memberType,
						m.memberStatus,
						m.memberTours ?? 0,
						m.createdAt ? formatDate(m.createdAt) : '',
					]),
				];
			case 'tours':
				return [
					['Tour ID', 'Title', 'Destination', 'Type', 'Price ($)', 'Duration (days)', 'Max Guests', 'Views', 'Rating', 'Status', 'Created At'],
					...allTours.map((t) => [
						t._id,
						t.tourTitle,
						t.tourDestination,
						t.tourType,
						t.tourPrice,
						t.tourDuration,
						t.tourMaxGuests,
						t.tourViews ?? 0,
						t.tourRating ?? 0,
						t.tourStatus,
						t.createdAt ? formatDate(t.createdAt) : '',
					]),
				];
			default:
				return [[]];
		}
	};

	const handleGenerate = (key: string) => {
		setGenerating(key);
		setTimeout(() => {
			const rows = buildRows(key);
			const now = new Date();
			const dateStr = now.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
			const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
			const rt = REPORT_TYPES.find((r) => r.key === key)!;
			const filename = `${rt.title.replace(' ', '_')}_${now.toISOString().slice(0, 10)}.csv`;

			downloadCsv(filename, rows);

			setGenerated((prev) => [
				{
					name: rt.title,
					type: key,
					range: `Up to ${dateStr}`,
					generatedAt: `${dateStr} ${timeStr}`,
					format: 'CSV',
					rows,
				},
				...prev,
			]);
			setGenerating(null);
		}, 1000);
	};

	const handleDownloadGenerated = (entry: GeneratedEntry) => {
		const rt = REPORT_TYPES.find((r) => r.key === entry.type)!;
		downloadCsv(`${rt.title.replace(' ', '_')}_${entry.generatedAt.slice(0, 12)}.csv`, entry.rows);
	};

	return (
		<Bx className="adDashboard">
			{/* Header */}
			<Bx className="adHeader">
				<Bx>
					<Typography className="adPageTitle">Reports</Typography>
					<Typography className="adPageSub">Generate and download reports from real platform data.</Typography>
				</Bx>
				<Button
					startIcon={<FileDownloadOutlinedIcon />}
					onClick={() => REPORT_TYPES.forEach((rt) => handleGenerate(rt.key))}
					disabled={!!generating}
					sx={{ fontSize: 13, fontWeight: 500, borderRadius: '8px', border: '1px solid #e2e8f0', color: '#475569', textTransform: 'none', background: '#fff', '&:hover': { background: '#f8fafc' } }}
				>
					Download All
				</Button>
			</Bx>

			{/* Report type cards */}
			<Bx sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2, mb: 2.5 }}>
				{REPORT_TYPES.map((rt) => (
					<Bx key={rt.key} className="adCard" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
						<Bx sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
							<Bx sx={{
								width: 48, height: 48, borderRadius: '12px', flexShrink: 0,
								background: rt.bg, color: rt.color,
								display: 'flex', alignItems: 'center', justifyContent: 'center',
							}}>
								{rt.icon}
							</Bx>
							<Bx>
								<Typography sx={{ fontSize: 13, fontWeight: 700, color: '#1e293b', lineHeight: 1.3 }}>{rt.title}</Typography>
								<Typography sx={{ fontSize: 12, color: '#94a3b8', mt: 0.5, lineHeight: 1.5 }}>{rt.desc}</Typography>
							</Bx>
						</Bx>
						<Button
							variant="outlined"
							size="small"
							startIcon={generating === rt.key
								? <AutorenewOutlinedIcon sx={{ animation: 'spin 1s linear infinite', '@keyframes spin': { from: { transform: 'rotate(0deg)' }, to: { transform: 'rotate(360deg)' } } }} />
								: <FileDownloadOutlinedIcon />}
							onClick={() => handleGenerate(rt.key)}
							disabled={!!generating}
							sx={{
								fontSize: 12, fontWeight: 600, borderRadius: '8px', textTransform: 'none',
								borderColor: rt.color, color: rt.color,
								'&:hover': { background: rt.bg, borderColor: rt.color },
								'&:disabled': { color: '#94a3b8', borderColor: '#e2e8f0' },
							}}
						>
							{generating === rt.key ? 'Generating...' : 'Generate CSV'}
						</Button>
					</Bx>
				))}
			</Bx>

			{/* Generated reports table */}
			<Bx className="adCard" sx={{ p: 0, overflow: 'hidden' }}>
				<Bx sx={{ px: 2.5, py: 2, borderBottom: '1px solid #f1f5f9' }}>
					<Typography sx={{ fontSize: 14, fontWeight: 700, color: '#1e293b' }}>Generated Reports</Typography>
					<Typography sx={{ fontSize: 12, color: '#94a3b8', mt: 0.2 }}>
						{generated.length === 0 ? 'No reports generated yet — click Generate to create one.' : 'Previously generated reports ready to download.'}
					</Typography>
				</Bx>
				{generated.length > 0 && (
					<TableContainer>
						<Table>
							<TableHead>
								<TableRow sx={{ '& th': { fontSize: 12, fontWeight: 600, color: '#94a3b8', borderBottom: '1px solid #f1f5f9', py: 1.5, whiteSpace: 'nowrap' } }}>
									<TableCell sx={{ pl: 3 }}>Report Name</TableCell>
									<TableCell>Type</TableCell>
									<TableCell>Date Range</TableCell>
									<TableCell>Generated At</TableCell>
									<TableCell>Format</TableCell>
									<TableCell>Rows</TableCell>
									<TableCell align="right" sx={{ pr: 3 }}>Actions</TableCell>
								</TableRow>
							</TableHead>
							<TableBody>
								{generated.map((r, i) => {
									const rt = REPORT_TYPES.find((t) => t.key === r.type);
									return (
										<TableRow key={i} hover sx={{ '& td': { borderBottom: '1px solid #f8fafc', py: 1.8 }, '&:last-child td': { borderBottom: 0 } }}>
											<TableCell sx={{ pl: 3 }}>
												<Bx sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
													<Bx sx={{
														width: 34, height: 34, borderRadius: '8px', flexShrink: 0,
														background: rt?.bg ?? '#f1f5f9', color: rt?.color ?? '#64748b',
														display: 'flex', alignItems: 'center', justifyContent: 'center',
													}}>
														<TableChartOutlinedIcon sx={{ fontSize: 17 }} />
													</Bx>
													<Typography sx={{ fontSize: 13, fontWeight: 600, color: '#1e293b' }}>{r.name}</Typography>
												</Bx>
											</TableCell>
											<TableCell>
												<Chip label={rt?.title.replace(' Report', '') ?? r.type} size="small" sx={{
													fontSize: 11, height: 22, fontWeight: 600, borderRadius: '6px',
													background: rt?.bg ?? '#f1f5f9', color: rt?.color ?? '#64748b',
												}} />
											</TableCell>
											<TableCell sx={{ fontSize: 13, color: '#475569' }}>{r.range}</TableCell>
											<TableCell sx={{ fontSize: 13, color: '#475569' }}>{r.generatedAt}</TableCell>
											<TableCell>
												<Chip label={r.format} size="small" sx={{
													fontSize: 11, height: 22, fontWeight: 600, borderRadius: '6px',
													background: FORMAT_STYLE[r.format]?.bg ?? '#f1f5f9',
													color: FORMAT_STYLE[r.format]?.color ?? '#64748b',
												}} />
											</TableCell>
											<TableCell sx={{ fontSize: 13, color: '#475569' }}>
												{(r.rows.length - 1).toLocaleString()} rows
											</TableCell>
											<TableCell align="right" sx={{ pr: 2 }}>
												<IconButton
													size="small"
													onClick={() => handleDownloadGenerated(r)}
													sx={{ color: '#94a3b8', '&:hover': { color: '#4f46e5', background: '#eef2ff' } }}
												>
													<DownloadOutlinedIcon sx={{ fontSize: 17 }} />
												</IconButton>
											</TableCell>
										</TableRow>
									);
								})}
							</TableBody>
						</Table>
					</TableContainer>
				)}
			</Bx>
		</Bx>
	);
};

export default ReportsPage;
