import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Box, Typography } from '@mui/material';
import {
	ChartBar,
	MapTrifold,
	Compass,
	BookOpen,
	Users,
	Star,
	Newspaper,
	CalendarBlank,
	Bell,
	ChartLine,
	FileText,
	GearSix,
} from 'phosphor-react';

const Bx = Box as any;

const NAV_ITEMS = [
	{ label: 'Dashboard', href: '/_admin', icon: ChartBar },
	{ label: 'Tours', href: '/_admin/tours', icon: MapTrifold },
	{ label: 'Destinations', href: '/_admin/destinations', icon: Compass },
	{ label: 'Bookings', href: '/_admin/bookings', icon: BookOpen },
	{ label: 'Members', href: '/_admin/users', icon: Users },
	{ label: 'Reviews', href: '/_admin/reviews', icon: Star },
	{ label: 'Guides / Articles', href: '/_admin/guides', icon: Newspaper },
	{ label: 'Events', href: '/_admin/events', icon: CalendarBlank },
	{ label: 'Notifications', href: '/_admin/notifications', icon: Bell },
	{ label: 'Analytics', href: '/_admin/analytics', icon: ChartLine },
	{ label: 'Reports', href: '/_admin/reports', icon: FileText },
	{ label: 'Settings', href: '/_admin/settings', icon: GearSix },
];

const AdminMenuList = () => {
	const router = useRouter();

	const isActive = (href: string) => {
		if (href === '/_admin') return router.pathname === '/_admin';
		return router.pathname.startsWith(href);
	};

	return (
		<Bx className="adSidebar">
			<Bx className="adNavList">
				{NAV_ITEMS.map(({ label, href, icon: Icon }) => (
					<Link href={href} key={label}>
						<Bx className={`adNavItem${isActive(href) ? ' adNavItemActive' : ''}`}>
							<Icon size={18} weight={isActive(href) ? 'fill' : 'regular'} />
							<Typography className="adNavLabel">{label}</Typography>
						</Bx>
					</Link>
				))}
			</Bx>
		</Bx>
	);
};

export default AdminMenuList;
