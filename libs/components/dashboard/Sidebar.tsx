// components/Sidebar.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { Bookings, Dashboard, Heart, Notifications, Profile, Reviews, Sparkles } from './DashboardIcons';
import { DashboardUser, SidebarNavItem } from '../../types/dashboard/dashboard';

const ICON_MAP: Record<SidebarNavItem['icon'], React.ElementType> = {
  dashboard: Dashboard,
  bookings: Bookings,
  saved: Heart,
  aiTrips: Sparkles,
  reviews: Reviews,
  notifications: Notifications,
  profile: Profile,
};

interface SidebarProps {
  items: SidebarNavItem[];
  activeItemId: string;
  user: DashboardUser;
}

export default function Sidebar({ items, activeItemId, user }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebarLogo">VENTURA</div>

      <nav className="sidebarNav">
        {items.map((item) => {
          const Icon = ICON_MAP[item.icon];
          const isActive = item.id === activeItemId;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`sidebarLink${isActive ? ' active' : ''}`}
            >
              <Icon size={18} />
              {item.label}
              {item.badgeCount && item.badgeCount > 0 && (
                <span className="sidebarBadge">{item.badgeCount}</span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="sidebarFooter">
        <div className="sidebarUserRow">
          {user.avatarUrl ? (
            <img src={user.avatarUrl} alt={user.fullName} className="sidebarUserAvatar" />
          ) : (
            <div className="sidebarUserAvatar" />
          )}
          <div>
            <div className="sidebarUserName">{user.fullName}</div>
            <div className="sidebarUserMeta">Member since {user.memberSince}</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
