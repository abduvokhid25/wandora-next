import React, { useState } from 'react';
import {
	Box, Button, Chip, Divider, MenuItem, Select, TextField, Typography,
} from '@mui/material';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import MarkEmailReadOutlinedIcon from '@mui/icons-material/MarkEmailReadOutlined';
import OpenInNewOutlinedIcon from '@mui/icons-material/OpenInNewOutlined';
import AdsClickOutlinedIcon from '@mui/icons-material/AdsClickOutlined';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';

// ── Mock data ────────────────────────────────────────────────────────────────

const STATS = [
	{ label: 'Total Sent',  value: '1,245', change: null,    icon: <NotificationsOutlinedIcon />, bg: '#ede9fe', color: '#7c3aed' },
	{ label: 'Delivered',   value: '1,180', change: null,    icon: <MarkEmailReadOutlinedIcon />, bg: '#d1fae5', color: '#059669' },
	{ label: 'Open Rate',   value: '45.6%', change: '+3.2%', icon: <OpenInNewOutlinedIcon />,     bg: '#fef3c7', color: '#d97706' },
	{ label: 'Clicks',      value: '320',   change: null,    icon: <AdsClickOutlinedIcon />,      bg: '#e0f2fe', color: '#0284c7' },
];

const RECENT = [
	{ title: 'Summer Sale is Live!',    sub: 'Sent to all subscribers', date: 'May 16, 2026', color: '#7c3aed', bg: '#ede9fe' },
	{ title: 'New Tours Added',         sub: 'Sent to subscribers',     date: 'May 16, 2026', color: '#059669', bg: '#d1fae5' },
	{ title: 'Weekend Getaway Ideas',   sub: 'Sent to subscribers',     date: 'May 14, 2026', color: '#0284c7', bg: '#e0f2fe' },
	{ title: 'Flash Sale: 30% Off!',    sub: 'Sent to all users',       date: 'May 12, 2026', color: '#d97706', bg: '#fef3c7' },
	{ title: 'New Destinations Available', sub: 'Sent to subscribers',  date: 'May 10, 2026', color: '#7c3aed', bg: '#ede9fe' },
];

// ── Component ────────────────────────────────────────────────────────────────

const NotificationsPage = () => {
	const [audience, setAudience]   = useState('All Users');
	const [type, setType]           = useState('Promotion');
	const [title, setTitle]         = useState('');
	const [message, setMessage]     = useState('');

	return (
		<Box className="adDashboard">
			{/* Header */}
			<Box className="adHeader">
				<Box>
					<Typography className="adPageTitle">Notifications Management</Typography>
					<Typography className="adPageSub">Send and manage platform notifications.</Typography>
				</Box>
				<Chip
					label="12 Unread"
					sx={{ fontSize: 12, height: 28, fontWeight: 600, background: '#fee2e2', color: '#dc2626', borderRadius: '8px' }}
				/>
			</Box>

			{/* Stats */}
			<Box className="adStatsRow" sx={{ gridTemplateColumns: 'repeat(4, 1fr)', mb: 2.5 }}>
				{STATS.map((s) => (
					<Box key={s.label} className="adStatCard">
						<Box className="adStatIcon" sx={{ background: s.bg, color: s.color }}>{s.icon}</Box>
						<Box className="adStatInfo">
							<Typography className="adStatLabel">{s.label}</Typography>
							<Typography className="adStatValue">{s.value}</Typography>
							{s.change && (
								<Box sx={{ display: 'flex', alignItems: 'center', gap: '3px', mt: '2px' }}>
									<TrendingUpIcon sx={{ fontSize: 13, color: '#16a34a' }} />
									<span style={{ fontSize: 11, fontWeight: 600, color: '#16a34a' }}>{s.change}</span>
									<span className="adStatChangeSub"> vs last 7 days</span>
								</Box>
							)}
						</Box>
					</Box>
				))}
			</Box>

			{/* Body: 2 columns */}
			<Box sx={{ display: 'flex', gap: 2.5, alignItems: 'flex-start' }}>
				{/* Recent notifications */}
				<Box className="adCard" sx={{ flex: 1, p: 0, overflow: 'hidden' }}>
					<Box sx={{ px: 2.5, py: 2, borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
						<Typography sx={{ fontSize: 14, fontWeight: 700, color: '#1e293b' }}>Recent Notifications</Typography>
						<Typography sx={{ fontSize: 12, color: '#4f46e5', cursor: 'pointer', fontWeight: 600 }}>View All</Typography>
					</Box>
					<Box>
						{RECENT.map((n, i) => (
							<Box key={i}>
								<Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, px: 2.5, py: 2 }}>
									<Box sx={{
										width: 36, height: 36, borderRadius: '10px', flexShrink: 0,
										background: n.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
									}}>
										<NotificationsOutlinedIcon sx={{ fontSize: 18, color: n.color }} />
									</Box>
									<Box sx={{ flex: 1, minWidth: 0 }}>
										<Typography sx={{ fontSize: 13, fontWeight: 600, color: '#1e293b', lineHeight: 1.3 }}>{n.title}</Typography>
										<Typography sx={{ fontSize: 12, color: '#94a3b8', mt: 0.3 }}>{n.sub}</Typography>
									</Box>
									<Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0 }}>
										<AccessTimeOutlinedIcon sx={{ fontSize: 12, color: '#94a3b8' }} />
										<Typography sx={{ fontSize: 11, color: '#94a3b8' }}>{n.date}</Typography>
									</Box>
								</Box>
								{i < RECENT.length - 1 && <Divider sx={{ borderColor: '#f8fafc' }} />}
							</Box>
						))}
					</Box>
				</Box>

				{/* Send notification form */}
				<Box className="adCard" sx={{ width: 360, flexShrink: 0, p: 0, overflow: 'hidden' }}>
					<Box sx={{ px: 2.5, py: 2, borderBottom: '1px solid #f1f5f9' }}>
						<Typography sx={{ fontSize: 14, fontWeight: 700, color: '#1e293b' }}>Send New Notification</Typography>
					</Box>
					<Box sx={{ px: 2.5, py: 2.5, display: 'flex', flexDirection: 'column', gap: 2 }}>
						{/* Row: Audience + Type */}
						<Box sx={{ display: 'flex', gap: 1.5 }}>
							<Box sx={{ flex: 1 }}>
								<Typography sx={{ fontSize: 12, fontWeight: 600, color: '#475569', mb: 0.8 }}>Audience</Typography>
								<Select value={audience} onChange={(e) => setAudience(e.target.value)} size="small" fullWidth
									sx={{ fontSize: 13, borderRadius: '8px', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}>
									{['All Users', 'Subscribers', 'New Users', 'Guides'].map((a) => (
										<MenuItem key={a} value={a} sx={{ fontSize: 13 }}>{a}</MenuItem>
									))}
								</Select>
							</Box>
							<Box sx={{ flex: 1 }}>
								<Typography sx={{ fontSize: 12, fontWeight: 600, color: '#475569', mb: 0.8 }}>Type</Typography>
								<Select value={type} onChange={(e) => setType(e.target.value)} size="small" fullWidth
									sx={{ fontSize: 13, borderRadius: '8px', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}>
									{['Promotion', 'Announcement', 'Alert', 'Update'].map((t) => (
										<MenuItem key={t} value={t} sx={{ fontSize: 13 }}>{t}</MenuItem>
									))}
								</Select>
							</Box>
						</Box>

						{/* Title */}
						<Box>
							<Typography sx={{ fontSize: 12, fontWeight: 600, color: '#475569', mb: 0.8 }}>Title</Typography>
							<TextField
								value={title}
								onChange={(e) => setTitle(e.target.value)}
								placeholder="Summer Sale is Live!"
								size="small"
								fullWidth
								inputProps={{ style: { fontSize: 13 } }}
								sx={{ '& .MuiOutlinedInput-root': { borderRadius: '8px', '& fieldset': { borderColor: '#e2e8f0' } } }}
							/>
						</Box>

						{/* Message */}
						<Box>
							<Typography sx={{ fontSize: 12, fontWeight: 600, color: '#475569', mb: 0.8 }}>Message</Typography>
							<TextField
								value={message}
								onChange={(e) => setMessage(e.target.value)}
								placeholder="Enjoy up to 30% off on selected tours. Book now and explore the world!"
								multiline
								rows={4}
								fullWidth
								inputProps={{ style: { fontSize: 13 } }}
								sx={{ '& .MuiOutlinedInput-root': { borderRadius: '8px', '& fieldset': { borderColor: '#e2e8f0' } } }}
							/>
						</Box>

						<Button
							variant="contained"
							startIcon={<SaveOutlinedIcon />}
							fullWidth
							sx={{ fontSize: 13, fontWeight: 600, borderRadius: '8px', background: '#4f46e5', textTransform: 'none', boxShadow: 'none', py: 1.2, '&:hover': { background: '#4338ca', boxShadow: 'none' } }}
						>
							Save Changes
						</Button>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};

export default NotificationsPage;
