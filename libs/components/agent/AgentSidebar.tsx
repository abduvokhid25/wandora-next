'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { logOut } from '../../auth';
import { AgentNavItem, AgentUser } from '../../types/agent/agent';
import SpaceDashboardRoundedIcon from '@mui/icons-material/SpaceDashboardRounded';
import ExploreOutlinedIcon from '@mui/icons-material/ExploreOutlined';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';

const ICON_MAP: Record<AgentNavItem['icon'], React.ElementType> = {
  dashboard: SpaceDashboardRoundedIcon,
  tours: ExploreOutlinedIcon,
  bookings: CalendarMonthRoundedIcon,
  customers: GroupsOutlinedIcon,
  reviews: StarBorderRoundedIcon,
  earnings: AccountBalanceWalletOutlinedIcon,
  messages: ChatBubbleOutlineRoundedIcon,
  profile: PersonOutlineRoundedIcon,
  settings: SettingsOutlinedIcon,
};

export const AGENT_NAV_ITEMS: AgentNavItem[] = [
  { id: 'dashboard', label: 'Dashboard', href: '/agent', icon: 'dashboard' },
  { id: 'tours', label: 'My Tours', href: '/agent/tours', icon: 'tours' },
  { id: 'bookings', label: 'Bookings', href: '/agent/bookings', icon: 'bookings' },
  { id: 'customers', label: 'Customers', href: '/agent/customers', icon: 'customers' },
  { id: 'reviews', label: 'Reviews', href: '/agent/reviews', icon: 'reviews' },
  { id: 'earnings', label: 'Earnings', href: '/agent/earnings', icon: 'earnings' },
  { id: 'messages', label: 'Messages', href: '/agent/messages', icon: 'messages' },
];

interface AgentSidebarProps {
  activeId: string;
  user?: AgentUser;
  unreadMessages?: number;
}

export default function AgentSidebar({ activeId, user, unreadMessages = 0 }: AgentSidebarProps) {
  const router = useRouter();

  return (
    <aside className="agentSidebar">
      <div className="agentSidebar__brand">
        <span className="agentSidebar__brandIcon">✦</span>
        <div>
          <div className="agentSidebar__brandName">VENTURA</div>
          <div className="agentSidebar__brandSub">Agent Panel</div>
        </div>
      </div>

      <nav className="agentSidebar__nav">
        {AGENT_NAV_ITEMS.map((item) => {
          const Icon = ICON_MAP[item.icon];
          const isActive = item.id === activeId;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`agentSidebar__link${isActive ? ' agentSidebar__link--active' : ''}`}
            >
              <Icon sx={{ fontSize: 18 }} />
              <span>{item.label}</span>
              {item.id === 'messages' && unreadMessages > 0 && (
                <span className="agentSidebar__badge">{unreadMessages}</span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="agentSidebar__divider" />

      <nav className="agentSidebar__bottom">
        <Link href="/mypage?category=myProfile" className="agentSidebar__link">
          <PersonOutlineRoundedIcon sx={{ fontSize: 18 }} />
          <span>Profile</span>
        </Link>
        <Link href="/agent/settings" className="agentSidebar__link">
          <SettingsOutlinedIcon sx={{ fontSize: 18 }} />
          <span>Settings</span>
        </Link>
        <button className="agentSidebar__link agentSidebar__logout" onClick={() => logOut()}>
          <LogoutRoundedIcon sx={{ fontSize: 18 }} />
          <span>Logout</span>
        </button>
      </nav>

      <div className="agentSidebar__cta">
        <p className="agentSidebar__ctaText">Grow your travel business with Ventura</p>
        <Link href="/agent/tours/new" className="agentSidebar__ctaBtn">
          <AddRoundedIcon sx={{ fontSize: 16 }} />
          Add New Tour
        </Link>
      </div>

      {user && (
        <div className="agentSidebar__user">
          {user.avatarUrl ? (
            <img src={user.avatarUrl} alt="" className="agentSidebar__userAvatar" />
          ) : (
            <div className="agentSidebar__userAvatarFallback">
              {(user.fullName || user.nick || 'A')[0].toUpperCase()}
            </div>
          )}
          <div className="agentSidebar__userInfo">
            <span className="agentSidebar__userName">{user.fullName || user.nick}</span>
            <span className="agentSidebar__userRole">Explorer Agent</span>
          </div>
        </div>
      )}
    </aside>
  );
}
