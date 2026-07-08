'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import { useQuery, useMutation, useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import { getJwtToken, updateUserInfo } from '../../auth';
import { REACT_APP_API_URL } from '../../config';
import Sidebar from './Sidebar';
import { SIDEBAR_ITEMS } from './sidebarItems';
import { DashboardUser } from '../../types/dashboard/dashboard';
import { useSocket } from '../../hooks/useSocket';
import {
  GET_MY_NOTIFICATIONS,
} from '../../../apollo/user/query';
import {
  MARK_NOTIFICATION_READ,
  MARK_ALL_NOTIFICATIONS_READ,
  DELETE_NOTIFICATION,
} from '../../../apollo/user/mutation';

type NType = 'booking' | 'ai_trip' | 'payment' | 'review' | 'promo' | 'system';
type Tab   = 'All' | 'Unread' | 'Bookings' | 'AI Trips' | 'Promotions' | 'System';

const ICON_MAP: Record<string, { emoji: string; bg: string }> = {
  BOOKING:  { emoji: '📅', bg: '#e8f5e9' },
  AI_TRIP:  { emoji: '✦',  bg: '#f3f0ff' },
  PAYMENT:  { emoji: '💳', bg: '#e3f2fd' },
  REVIEW:   { emoji: '⭐', bg: '#fff8e1' },
  PROMO:    { emoji: '🎁', bg: '#fce4ec' },
  SYSTEM:   { emoji: '🔔', bg: '#f5f5f5' },
  LIKE:     { emoji: '❤️', bg: '#fce4ec' },
  COMMENT:  { emoji: '💬', bg: '#e3f2fd' },
};

const GROUP_TAB_MAP: Record<string, Tab> = {
  BOOKINGS:   'Bookings',
  AI_TRIPS:   'AI Trips',
  PROMOTIONS: 'Promotions',
  SYSTEM:     'System',
  TOUR:       'Bookings',
  MEMBER:     'System',
  ARTICLE:    'System',
};

const formatTime = (iso: string): string => {
  const diff = Date.now() - new Date(iso).getTime();
  const mins  = Math.floor(diff / 60000);
  if (mins < 60)  return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs  < 24)  return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
};

export default function NotificationsPage() {
  const router = useRouter();
  const user   = useReactiveVar(userVar);
  const [activeTab, setActiveTab] = useState<Tab>('All');
  const [localList, setLocalList] = useState<any[]>([]);

  useEffect(() => {
    const jwt = getJwtToken();
    if (jwt) { updateUserInfo(jwt); return; }
    void router.replace('/login');
  }, [router]);

  const { data, loading, refetch } = useQuery(GET_MY_NOTIFICATIONS, {
    variables: { input: { page: 1, limit: 100 } },
    fetchPolicy: 'network-only',
    onCompleted: (d) => setLocalList(d?.getNotifications?.list ?? []),
  });

  // Real-time: prepend incoming notification
  const handleNewNotification = useCallback((notif: any) => {
    setLocalList((prev) => [notif, ...prev]);
  }, []);
  useSocket(handleNewNotification);

  const [markRead]    = useMutation(MARK_NOTIFICATION_READ);
  const [markAllRead] = useMutation(MARK_ALL_NOTIFICATIONS_READ);
  const [deleteNotif] = useMutation(DELETE_NOTIFICATION);

  const handleMarkRead = async (id: string) => {
    setLocalList((prev) =>
      prev.map((n) => n._id === id ? { ...n, notificationStatus: 'READ' } : n)
    );
    await markRead({ variables: { input: { notificationId: id } } });
  };

  const handleMarkAllRead = async () => {
    setLocalList((prev) => prev.map((n) => ({ ...n, notificationStatus: 'READ' })));
    await markAllRead();
  };

  const handleDelete = async (id: string) => {
    setLocalList((prev) => prev.filter((n) => n._id !== id));
    await deleteNotif({ variables: { input: { notificationId: id } } });
  };

  const filtered = useMemo(() => {
    return localList.filter((n) => {
      if (activeTab === 'All')    return true;
      if (activeTab === 'Unread') return n.notificationStatus === 'WAIT';
      return GROUP_TAB_MAP[n.notificationGroup] === activeTab;
    });
  }, [localList, activeTab]);

  const unreadCount = localList.filter((n) => n.notificationStatus === 'WAIT').length;

  const TABS: Tab[] = ['All', 'Unread', 'Bookings', 'AI Trips', 'Promotions', 'System'];
  const tabCounts: Record<Tab, number> = {
    All:         localList.length,
    Unread:      unreadCount,
    Bookings:    localList.filter((n) => GROUP_TAB_MAP[n.notificationGroup] === 'Bookings').length,
    'AI Trips':  localList.filter((n) => GROUP_TAB_MAP[n.notificationGroup] === 'AI Trips').length,
    Promotions:  localList.filter((n) => GROUP_TAB_MAP[n.notificationGroup] === 'Promotions').length,
    System:      localList.filter((n) => GROUP_TAB_MAP[n.notificationGroup] === 'System').length,
  };

  const dashboardUser: DashboardUser = {
    fullName:    user?.memberFullName || user?.memberNick || 'Ventura Traveler',
    avatarUrl:   user?.memberImage ? `${REACT_APP_API_URL}/${user.memberImage}` : undefined,
    memberSince: 'Member',
  };

  return (
    <div className="shell">
      <Sidebar items={SIDEBAR_ITEMS} activeItemId="notifications" user={dashboardUser} unreadCount={unreadCount} />

      <main className="main">
        {/* Header */}
        <div className="ntHeader">
          <div>
            <h1 className="ntTitle">Notifications</h1>
            <p className="ntSubtitle">Stay updated with your bookings, trips, and offers.</p>
          </div>
          <button className="ntMarkAll" onClick={handleMarkAllRead}>
            ✓ Mark all as read
          </button>
        </div>

        {/* Tabs */}
        <div className="ntTabs">
          {TABS.map((tab) => (
            <button
              key={tab}
              className={`ntTab${activeTab === tab ? ' active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
              {tabCounts[tab] > 0 && <span className="ntTabCount">{tabCounts[tab]}</span>}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <div className="ntList">
            {[1,2,3].map((i) => (
              <div key={i} className="ntItem" style={{ opacity: 0.4 }}>
                <div className="ntItem__icon" style={{ background: '#f0f0f0' }} />
                <div className="ntItem__body">
                  <div style={{ height: 14, background: '#f0f0f0', borderRadius: 4, marginBottom: 6, width: '60%' }} />
                  <div style={{ height: 12, background: '#f0f0f0', borderRadius: 4, width: '80%' }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* List */}
        {!loading && (
          <div className="ntList">
            {filtered.map((n) => {
              const { emoji, bg } = ICON_MAP[n.notificationType] ?? { emoji: '🔔', bg: '#f5f5f5' };
              const isUnread = n.notificationStatus === 'WAIT';
              return (
                <div
                  key={n._id}
                  className={`ntItem${isUnread ? ' ntItem--unread' : ''}`}
                  onClick={() => isUnread && handleMarkRead(n._id)}
                  style={{ cursor: isUnread ? 'pointer' : 'default' }}
                >
                  <div className="ntItem__icon" style={{ background: bg }}>{emoji}</div>
                  <div className="ntItem__body">
                    <div className="ntItem__title">{n.notificationTitle}</div>
                    {n.notificationDesc && (
                      <div className="ntItem__desc">{n.notificationDesc}</div>
                    )}
                  </div>
                  <div className="ntItem__right">
                    <span className="ntItem__time">{formatTime(n.createdAt)}</span>
                    {isUnread && <span className="ntItem__dot" />}
                    <button
                      className="ntItem__del"
                      onClick={(e) => { e.stopPropagation(); handleDelete(n._id); }}
                      title="Delete"
                    >
                      ×
                    </button>
                  </div>
                </div>
              );
            })}

            {filtered.length === 0 && (
              <div className="ntEmpty">
                <span>🔔</span>
                <p>No notifications here yet.</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
