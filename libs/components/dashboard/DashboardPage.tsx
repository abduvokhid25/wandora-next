// components/DashboardPage.tsx
'use client';

import React, { useEffect, useMemo } from 'react';
import { useQuery, useReactiveVar } from '@apollo/client';
import { useRouter } from 'next/router';
import { userVar } from '../../../apollo/store';
import { GET_FAVORITES, GET_MEMBER, GET_MY_BOOKINGS, GET_VISITED } from '../../../apollo/user/query';
import { getJwtToken, updateUserInfo } from '../../auth';
import { REACT_APP_API_URL } from '../../config';
import Sidebar from './Sidebar';
import StatCard from './Statcards';
import UpcomingTourBanner from './UpcomingTours';
import QuickLinks from './QuickLinks';
import RecentActivity from './RecentActivity';
import { daysUntil } from '../../types/dashboard/dateutils';
import { Direction } from '../../enums/common.enum';
import { Booking } from '../../types/booking/booking';
import {
  DashboardStat,
  DashboardUser,
  QuickLink,
  RecentActivityItem,
  SidebarNavItem,
  UpcomingTour,
} from '../../types/dashboard/dashboard';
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

const QUICK_LINKS: QuickLink[] = [
  { id: 'bookings', label: 'My Bookings', href: '/dashboard/bookings', icon: 'bookings' },
  { id: 'saved', label: 'Saved Tours', href: '/dashboard/saved-tours', icon: 'saved' },
  { id: 'aiPlanner', label: 'AI Planner', href: '/planner', icon: 'aiPlanner' },
  { id: 'profile', label: 'Edit Profile', href: '/mypage?category=myProfile', icon: 'profile' },
];

const ORDINARY_LIMIT = 3;
const DASHBOARD_BOOKINGS_LIMIT = 1000;

const formatShortDate = (value?: string | Date) => {
  if (!value) return 'Recently';

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Recently';

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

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

export default function DashboardPage() {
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
  const ordinaryInput = useMemo(() => ({ page: 1, limit: ORDINARY_LIMIT }), []);
  const bookingsInput = useMemo(
    () => ({
      page: 1,
      limit: DASHBOARD_BOOKINGS_LIMIT,
      sort: 'createdAt',
      direction: Direction.DESC,
    }),
    [],
  );
  const upcomingBookingsInput = useMemo(
    () => ({
      page: 1,
      limit: 1,
      upcomingOnly: true,
      sort: 'travelDate',
      direction: Direction.ASC,
    }),
    [],
  );

  const { data: memberData, loading: memberLoading } = useQuery(GET_MEMBER, {
    fetchPolicy: 'network-only',
    variables: { input: memberId },
    skip: !memberId,
  });

  const { data: favoritesData, loading: favoritesLoading } = useQuery(GET_FAVORITES, {
    fetchPolicy: 'network-only',
    variables: { input: ordinaryInput },
    skip: !memberId,
  });

  const { data: visitedData, loading: visitedLoading } = useQuery(GET_VISITED, {
    fetchPolicy: 'network-only',
    variables: { input: ordinaryInput },
    skip: !memberId,
  });

  const { data: bookingsData, loading: bookingsLoading } = useQuery(GET_MY_BOOKINGS, {
    fetchPolicy: 'network-only',
    variables: { input: bookingsInput },
    skip: !memberId,
  });

  const { data: upcomingBookingsData, loading: upcomingBookingsLoading } = useQuery(GET_MY_BOOKINGS, {
    fetchPolicy: 'network-only',
    variables: { input: upcomingBookingsInput },
    skip: !memberId,
  });

  const member = memberData?.getMember as Member | undefined;
  const favoriteTours = (favoritesData?.getFavorites?.list || []) as Tour[];
  const visitedTours = (visitedData?.getVisited?.list || []) as Tour[];
  const bookings = (bookingsData?.getMyBookings || []) as Booking[];
  const upcomingBooking = (upcomingBookingsData?.getMyBookings?.[0] || null) as Booking | null;
  const favoriteTotal = favoritesData?.getFavorites?.metaCounter?.[0]?.total || 0;
  const visitedTotal = visitedData?.getVisited?.metaCounter?.[0]?.total || 0;

  const dashboardUser: DashboardUser = useMemo(
    () => ({
      fullName: member?.memberFullName || member?.memberNick || user?.memberNick || 'Ventura Traveler',
      avatarUrl: resolveMemberImage(member?.memberImage || user?.memberImage),
      memberSince: member?.createdAt ? String(new Date(member.createdAt).getFullYear()) : 'Member',
    }),
    [member, user],
  );

  const stats: DashboardStat[] = useMemo(
    () => [
      { id: 'totalBookings', label: 'Total Bookings', value: bookingsLoading ? '...' : bookings.length, icon: 'bookings' },
      { id: 'upcoming', label: 'Upcoming Trips', value: upcomingBookingsLoading ? '...' : (upcomingBooking ? 1 : 0), icon: 'upcoming' },
      {
        id: 'totalSpent',
        label: 'Total Spent',
        value: bookingsLoading ? '...' : `$${bookings.reduce((sum, booking) => sum + (booking.totalAmount || 0), 0).toLocaleString()}`,
        icon: 'spent',
      },
      { id: 'savedTours', label: 'Saved Tours', value: favoritesLoading ? '...' : favoriteTotal, icon: 'saved' },
    ],
    [bookings, bookingsLoading, favoriteTotal, favoritesLoading, upcomingBooking, upcomingBookingsLoading],
  );

  const upcomingTour: UpcomingTour | null = useMemo(() => {
    if (!upcomingBooking) return null;

    const travelDate = new Date(upcomingBooking.travelDate);
    const tourData = upcomingBooking.tourData;

    return {
      bookingId: upcomingBooking.bookingId || upcomingBooking._id,
      tourId: upcomingBooking.tourId,
      title: tourData?.tourTitle || 'Upcoming Ventura Trip',
      location: tourData?.tourDestination ? String(tourData.tourDestination).replace(/_/g, ' ') : 'Ventura destination',
      imageUrl: resolveTourImage(tourData?.tourImages?.[0]),
      startDate: travelDate.toISOString(),
      durationDays: tourData?.tourDuration || 1,
      guestCount: upcomingBooking.guestCount,
      daysUntilStart: daysUntil(travelDate),
    };
  }, [upcomingBooking]);

  const activityItems: RecentActivityItem[] = useMemo(() => {
    const items: RecentActivityItem[] = [];

    if (bookings[0]) {
      items.push({
        id: `booking-${bookings[0].bookingId || bookings[0]._id}`,
        type: 'booking_confirmed',
        message: `Booking confirmed for ${bookings[0].tourData?.tourTitle || 'your upcoming trip'}.`,
        timestamp: formatShortDate(bookings[0].createdAt),
      });
    }

    if (favoriteTours[0]) {
      items.push({
        id: `saved-${favoriteTours[0]._id}`,
        type: 'tour_saved',
        message: `Saved tour: ${favoriteTours[0].tourTitle}.`,
        timestamp: formatShortDate(favoriteTours[0].updatedAt || favoriteTours[0].createdAt),
      });
    }

    if (visitedTours[0]) {
      items.push({
        id: `visited-${visitedTours[0]._id}`,
        type: 'ai_trip_created',
        message: `Recently viewed: ${visitedTours[0].tourTitle}.`,
        timestamp: formatShortDate(visitedTours[0].updatedAt || visitedTours[0].createdAt),
      });
    }

    if (member?.createdAt) {
      items.push({
        id: `member-${member._id}`,
        type: 'booking_confirmed',
        message: `Your Ventura account is active and ready for your next trip.`,
        timestamp: formatShortDate(member.createdAt),
      });
    }

    return items.slice(0, 3);
  }, [bookings, favoriteTours, member, visitedTours]);

  const handleViewBooking = (bookingId: string) => {
    const booking = bookings.find((item) => (item.bookingId || item._id) === bookingId);
    if (booking?.tourId) {
      void router.push(`/tours/detail?id=${booking.tourId}`);
      return;
    }

    void router.push('/tours');
  };

  const handleBrowseTours = () => {
    void router.push('/tours');
  };

  return (
    <div className="shell">
      <Sidebar items={SIDEBAR_ITEMS} activeItemId="dashboard" user={dashboardUser} />

      <div className="mobileTopbar">
        <span className="mobileLogo">VENTURA</span>
      </div>

      <main className="main">
        <div className="pageHeader">
          <h1 className="pageTitle">Welcome back, {dashboardUser.fullName.split(' ')[0]}!</h1>
          <p className="pageSubtitle">Here&apos;s what&apos;s happening with your trips.</p>
        </div>

        <div className="statsGrid">
          {stats.map((stat) => (
            <StatCard stat={stat} key={stat.id} />
          ))}
        </div>

        <UpcomingTourBanner
          tour={upcomingTour}
          onViewBooking={handleViewBooking}
          onBrowseTours={handleBrowseTours}
        />

        <div className="twoColSection">
          <QuickLinks links={QUICK_LINKS} />
          <RecentActivity items={activityItems} />
        </div>
      </main>
    </div>
  );
}
