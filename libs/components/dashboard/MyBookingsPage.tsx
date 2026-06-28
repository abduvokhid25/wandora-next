'use client';

import React, { useEffect, useMemo } from 'react';
import { useQuery, useReactiveVar } from '@apollo/client';
import { useRouter } from 'next/router';
import { userVar } from '../../../apollo/store';
import { GET_MEMBER, GET_MY_BOOKINGS } from '../../../apollo/user/query';
import { getJwtToken, updateUserInfo } from '../../auth';
import { REACT_APP_API_URL } from '../../config';
import { Direction } from '../../enums/common.enum';
import { Booking } from '../../types/booking/booking';
import { DashboardUser, SidebarNavItem } from '../../types/dashboard/dashboard';
import { Member } from '../../types/member/member';
import { ArrowRight, Calendar, MapPin, Users } from './DashboardIcons';
import Sidebar from './Sidebar';

const SIDEBAR_ITEMS: SidebarNavItem[] = [
	{ id: 'dashboard', label: 'Dashboard', href: '/dashboard', icon: 'dashboard' },
	{ id: 'bookings', label: 'My Bookings', href: '/dashboard/bookings', icon: 'bookings' },
	{ id: 'saved', label: 'Saved Tours', href: '/dashboard/saved-tours', icon: 'saved' },
	{ id: 'aiTrips', label: 'AI Trips', href: '/dashboard/ai-trips', icon: 'aiTrips' },
	{ id: 'reviews', label: 'Reviews', href: '/dashboard/reviews', icon: 'reviews' },
	{ id: 'notifications', label: 'Notifications', href: '/dashboard/notifications', icon: 'notifications' },
	{ id: 'profile', label: 'Profile', href: '/mypage?category=myProfile', icon: 'profile' },
];

const BOOKINGS_LIMIT = 24;

const resolveMemberImage = (image?: string) => {
	if (!image) return undefined;
	if (image.startsWith('/')) return image;
	return `${REACT_APP_API_URL}/${image}`;
};

const resolveTourImage = (image?: string) => {
	if (!image) return '/img/hero/hero1.jpg';
	if (image.startsWith('http://') || image.startsWith('https://') || image.startsWith('/')) return image;
	return `${REACT_APP_API_URL}/${image}`;
};

const formatTravelDate = (value: string | Date) => {
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return 'Date unavailable';

	return date.toLocaleDateString('en-US', {
		month: 'short',
		day: 'numeric',
		year: 'numeric',
	});
};

const formatDestination = (value?: string) => {
	if (!value) return 'Ventura destination';
	return String(value).replace(/_/g, ' ');
};

const getStatusLabel = (booking: Booking) => {
	const bookingStatus = booking.bookingStatus || 'PENDING';
	const paymentStatus = booking.paymentStatus || 'UNPAID';
	return `${bookingStatus} / ${paymentStatus}`;
};

export default function MyBookingsPage() {
	const router = useRouter();
	const user = useReactiveVar(userVar);

	useEffect(() => {
		const jwt = getJwtToken();
		if (jwt) {
			updateUserInfo(jwt);
			return;
		}

		void router.replace('/login');
	}, [router]);

	const memberId = user?._id;
	const bookingsInput = useMemo(
		() => ({
			page: 1,
			limit: BOOKINGS_LIMIT,
			sort: 'createdAt',
			direction: Direction.DESC,
		}),
		[],
	);

	const { data: memberData } = useQuery(GET_MEMBER, {
		fetchPolicy: 'network-only',
		variables: { input: memberId },
		skip: !memberId,
	});

	const { data: bookingsData, loading: bookingsLoading } = useQuery(GET_MY_BOOKINGS, {
		fetchPolicy: 'network-only',
		variables: { input: bookingsInput },
		skip: !memberId,
	});

	const member = memberData?.getMember as Member | undefined;
	const bookings = (bookingsData?.getMyBookings || []) as Booking[];

	const dashboardUser: DashboardUser = useMemo(
		() => ({
			fullName: member?.memberFullName || member?.memberNick || user?.memberNick || 'Ventura Traveler',
			avatarUrl: resolveMemberImage(member?.memberImage || user?.memberImage),
			memberSince: member?.createdAt ? String(new Date(member.createdAt).getFullYear()) : 'Member',
		}),
		[member, user],
	);

	return (
		<div className="shell">
			<Sidebar items={SIDEBAR_ITEMS} activeItemId="bookings" user={dashboardUser} />

			<div className="mobileTopbar">
				<span className="mobileLogo">VENTURA</span>
			</div>

			<main className="main">
				<div className="pageHeader">
					<h1 className="pageTitle">My Bookings</h1>
					<p className="pageSubtitle">Track your confirmed trips, payment status, and upcoming departures.</p>
				</div>

				{bookingsLoading ? (
					<div className="dashboardEmptyState">
						<p>Loading your bookings...</p>
					</div>
				) : bookings.length ? (
					<div className="bookingCardsGrid">
						{bookings.map((booking) => (
							<article className="bookingCard" key={booking.bookingId || booking._id}>
								<div className="bookingCardImageWrap">
									<img
										src={resolveTourImage(booking.tourData?.tourImages?.[0])}
										alt={booking.tourData?.tourTitle || 'Ventura tour'}
										className="bookingCardImage"
									/>
									<span className="bookingCardBadge">{getStatusLabel(booking)}</span>
								</div>

								<div className="bookingCardBody">
									<div className="bookingCardCode">#{booking.bookingId || booking._id}</div>
									<h3 className="bookingCardTitle">{booking.tourData?.tourTitle || 'Ventura Trip'}</h3>

									<div className="bookingCardMeta">
										<span>
											<MapPin size={14} />
											{formatDestination(booking.tourData?.tourDestination)}
										</span>
										<span>
											<Calendar size={14} />
											{formatTravelDate(booking.travelDate)}
										</span>
										<span>
											<Users size={14} />
											{booking.guestCount} {booking.guestCount === 1 ? 'guest' : 'guests'}
										</span>
									</div>

									<div className="bookingCardBottom">
										<div className="bookingCardAmount">${(booking.totalAmount || 0).toLocaleString()}</div>

										<button
											type="button"
											className="bookingCardAction"
											onClick={() => void router.push(`/tours/detail?id=${booking.tourId}`)}
										>
											View Tour
											<ArrowRight size={16} />
										</button>
									</div>
								</div>
							</article>
						))}
					</div>
				) : (
					<div className="dashboardEmptyState">
						<h3>No bookings yet</h3>
						<p>Your upcoming tours will appear here after you complete your first booking.</p>
						<button type="button" className="dashboardPrimaryButton" onClick={() => void router.push('/tours')}>
							Browse Tours
						</button>
					</div>
				)}
			</main>
		</div>
	);
}
