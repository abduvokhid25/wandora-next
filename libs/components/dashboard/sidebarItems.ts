import { SidebarNavItem } from '../../types/dashboard/dashboard';

export const SIDEBAR_ITEMS: SidebarNavItem[] = [
  { id: 'dashboard',     label: 'Dashboard',     href: '/dashboard',                icon: 'dashboard'     },
  { id: 'bookings',      label: 'My Bookings',   href: '/dashboard/bookings',       icon: 'bookings'      },
  { id: 'saved',         label: 'Saved Tours',   href: '/dashboard/saved-tours',    icon: 'saved'         },
  { id: 'aiTrips',       label: 'AI Trips',      href: '/dashboard/ai-trips',       icon: 'aiTrips'       },
  { id: 'reviews',       label: 'Reviews',       href: '/dashboard/reviews',        icon: 'reviews'       },
  { id: 'notifications', label: 'Notifications', href: '/dashboard/notifications',  icon: 'notifications' },
];
