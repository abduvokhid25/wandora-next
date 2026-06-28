// types/dashboard.types.ts

export interface SidebarNavItem {
  id: string;
  label: string;
  href: string;
  icon: 'dashboard' | 'bookings' | 'saved' | 'aiTrips' | 'reviews' | 'notifications' | 'profile';
  badgeCount?: number; // e.g. unread notifications count
}

export interface DashboardUser {
  fullName: string;
  avatarUrl?: string;
  memberSince: string; // e.g. "2024"
}

// ---------------------------------
// Stat cards
// ---------------------------------
export interface DashboardStat {
  id: string;
  label: string;
  value: string | number;
  icon: 'bookings' | 'spent' | 'saved' | 'upcoming';
}

// ---------------------------------
// Upcoming tour banner
// ---------------------------------
export interface UpcomingTour {
  bookingId: string;
  tourId: string;
  title: string;
  location: string;
  imageUrl: string;
  startDate: string; // ISO date string
  durationDays: number;
  guestCount: number;
  daysUntilStart: number; // precomputed for display, e.g. "3 days to go"
}

// ---------------------------------
// Recent activity feed
// ---------------------------------
export interface RecentActivityItem {
  id: string;
  type: 'booking_confirmed' | 'review_posted' | 'tour_saved' | 'ai_trip_created';
  message: string;
  timestamp: string; // e.g. "2 days ago"
}

// ---------------------------------
// Quick links (shortcuts to other dashboard pages)
// ---------------------------------
export interface QuickLink {
  id: string;
  label: string;
  href: string;
  icon: 'bookings' | 'saved' | 'aiPlanner' | 'profile';
}