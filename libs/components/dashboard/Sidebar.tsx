// components/Sidebar.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { logOut } from '../../auth';
import { Bookings, Dashboard, Heart, LogoutIcon, Notifications, Profile, Reviews, Sparkles } from './DashboardIcons';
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
  unreadCount?: number;
}

export default function Sidebar({ items, activeItemId, user, unreadCount }: SidebarProps) {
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
              {item.id === 'notifications' && unreadCount && unreadCount > 0 ? (
                <span className="sidebarBadge">{unreadCount}</span>
              ) : item.badgeCount && item.badgeCount > 0 ? (
                <span className="sidebarBadge">{item.badgeCount}</span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="sidebarDivider" />

      <nav className="sidebarNav sidebarAccountNav">
        <Link href="/mypage?category=myProfile" className="sidebarLink">
          <Profile size={18} /> Profile
        </Link>
        <button className="sidebarLink sidebarLogoutBtn" onClick={() => logOut()}>
          <LogoutIcon size={18} /> Logout
        </button>
      </nav>

      <div className="sidebarAiCard">
        <p className="sidebarAiCard__text">Plan your next adventure with AI</p>
        <Link href="/planner" className="sidebarAiCard__btn">
          Start AI Planner ✦
        </Link>
      </div>
    </aside>
  );
}
