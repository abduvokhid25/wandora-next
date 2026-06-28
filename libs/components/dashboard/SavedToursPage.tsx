'use client';

import React, { useEffect, useMemo } from 'react';
import { useQuery, useReactiveVar } from '@apollo/client';
import { useRouter } from 'next/router';
import { userVar } from '../../../apollo/store';
import { GET_FAVORITES, GET_MEMBER } from '../../../apollo/user/query';
import { getJwtToken, updateUserInfo } from '../../auth';
import { REACT_APP_API_URL } from '../../config';
import { Calendar, Heart, MapPin, Users, ArrowRight } from './DashboardIcons';
import Sidebar from './Sidebar';
import { DashboardUser, SidebarNavItem } from '../../types/dashboard/dashboard';
import { Member } from '../../types/member/member';
import { Tour } from '../../types/tour/tour';

const SIDEBAR_ITEMS: SidebarNavItem[] = [
	{ id: 'dashboard', label: 'Dashboard', href: '/dashboard', icon: 'dashboard' },
	{ id: 'bookings', label: 'My Bookings', href: '/dashboard/bookings', icon: 'bookings' },
	{ id: 'saved', label: 'Saved Tours', href: '/dashboard/saved-tours', icon: 'saved' },
	{ id: 'aiTrips', label: 'AI Trips', href: '/dashboard/ai-trips', icon: 'aiTrips' },
	{ id: 'reviews', label: 'Reviews', href: '/dashboard/reviews', icon: 'reviews' },
	{ id: 'notifications', label: 'Notifications', href: '/dashboard/notifications', icon: 'notifications' },
	{ id: 'profile', label: 'Profile', href: '/mypage?category=myProfile', icon: 'profile' },
];

const FAVORITES_LIMIT = 24;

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

const formatDestination = (value?: string) => {
	if (!value) return 'Ventura destination';
	return String(value)
		.toLowerCase()
		.split('_')
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join(' ');
};

const formatSavedDate = (value?: string | Date) => {
	if (!value) return 'Saved recently';

	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return 'Saved recently';

	return `Saved ${date.toLocaleDateString('en-US', {
		month: 'short',
		day: 'numeric',
		year: 'numeric',
	})}`;
};

export default function SavedToursPage() {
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
	const favoritesInput = useMemo(
		() => ({
			page: 1,
			limit: FAVORITES_LIMIT,
		}),
		[],
	);

	const { data: memberData } = useQuery(GET_MEMBER, {
		fetchPolicy: 'network-only',
		variables: { input: memberId },
		skip: !memberId,
	});

	const { data: favoritesData, loading: favoritesLoading } = useQuery(GET_FAVORITES, {
		fetchPolicy: 'network-only',
		variables: { input: favoritesInput },
		skip: !memberId,
	});

	const member = memberData?.getMember as Member | undefined;
	const savedTours = (favoritesData?.getFavorites?.list || []) as Tour[];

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
			<Sidebar items={SIDEBAR_ITEMS} activeItemId="saved" user={dashboardUser} />

			<div className="mobileTopbar">
				<span className="mobileLogo">VENTURA</span>
			</div>

			<main className="main">
				<div className="pageHeader">
					<h1 className="pageTitle">Saved Tours</h1>
					<p className="pageSubtitle">Every tour you like will appear here so you can revisit it anytime.</p>
				</div>

				{favoritesLoading ? (
					<div className="dashboardEmptyState">
						<p>Loading your saved tours...</p>
					</div>
				) : savedTours.length ? (
					<div className="bookingCardsGrid">
						{savedTours.map((tour) => (
							<article className="bookingCard" key={tour._id}>
								<div className="bookingCardImageWrap">
									<img
										src={resolveTourImage(tour.tourImages?.[0])}
										alt={tour.tourTitle || 'Ventura tour'}
										className="bookingCardImage"
									/>
									<span className="bookingCardBadge">Saved Tour</span>
								</div>

								<div className="bookingCardBody">
									<div className="bookingCardCode">{formatSavedDate(tour.updatedAt || tour.createdAt)}</div>
									<h3 className="bookingCardTitle">{tour.tourTitle || 'Ventura Trip'}</h3>

									<div className="bookingCardMeta">
										<span>
											<MapPin size={14} />
											{formatDestination(tour.tourDestination)}
										</span>
										<span>
											<Calendar size={14} />
											{tour.tourDuration || 0} {(tour.tourDuration || 0) === 1 ? 'day' : 'days'}
										</span>
										<span>
											<Users size={14} />
											Max {tour.tourMaxGuests || 0} {(tour.tourMaxGuests || 0) === 1 ? 'guest' : 'guests'}
										</span>
										<span>
											<Heart size={14} />
											{tour.tourLikes || 0} likes
										</span>
									</div>

									<div className="bookingCardBottom">
										<div className="bookingCardAmount">${(tour.tourPrice || 0).toLocaleString()}</div>

										<button
											type="button"
											className="bookingCardAction"
											onClick={() => void router.push(`/tours/detail?id=${tour._id}`)}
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
						<h3>No saved tours yet</h3>
						<p>Like a tour from the tours pages and it will appear here automatically.</p>
						<button type="button" className="dashboardPrimaryButton" onClick={() => void router.push('/tours')}>
							Explore Tours
						</button>
					</div>
				)}
			</main>
		</div>
	);
}
