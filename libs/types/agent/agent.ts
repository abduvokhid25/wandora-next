export interface AgentNavItem {
  id: string;
  label: string;
  href: string;
  icon: 'dashboard' | 'tours' | 'bookings' | 'customers' | 'reviews' | 'earnings' | 'messages' | 'profile' | 'settings';
  badgeCount?: number;
}

export interface AgentUser {
  fullName: string;
  nick: string;
  avatarUrl?: string;
  memberType: string;
}

export interface AgentStatCard {
  label: string;
  value: string | number;
  sub?: string;
  trend?: number;
}
