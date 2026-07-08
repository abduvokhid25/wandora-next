'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useQuery, useMutation, useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import { getJwtToken, updateUserInfo } from '../../auth';
import { REACT_APP_API_URL } from '../../config';
import Sidebar from './Sidebar';
import { SIDEBAR_ITEMS } from './sidebarItems';
import { DashboardUser } from '../../types/dashboard/dashboard';
import { GET_MY_ITINERARIES } from '../../../apollo/user/query';

const STATUS_COLORS: Record<string, string> = {
  SAVED:  '#2a9a4a',
  DRAFT:  '#c9922a',
  BOOKED: '#2a7ac9',
};

const STATUS_LABELS: Record<string, string> = {
  SAVED:  'Saved',
  DRAFT:  'Draft',
  BOOKED: 'Booked',
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

const coverForDestination = (destination: string): string => {
  const map: Record<string, string> = {
    Istanbul: '/img/hero/hero-1.jpg',
    Bali: '/img/hero/herobali.png',
    Tokyo: '/img/hero/hero-2.jpg',
    Santorini: '/img/hero/hero-4.jpg',
  };
  return map[destination] ?? '/img/hero/hero1.jpg';
};

export default function AITripsPage() {
  const router = useRouter();
  const user   = useReactiveVar(userVar);
  const [activeTab, setActiveTab] = useState<'ALL' | 'SAVED' | 'DRAFT' | 'BOOKED'>('ALL');
  const [search, setSearch]       = useState('');

  useEffect(() => {
    const jwt = getJwtToken();
    if (jwt) { updateUserInfo(jwt); return; }
    void router.replace('/login');
  }, [router]);

  const { data, loading } = useQuery(GET_MY_ITINERARIES, {
    variables: { input: { page: 1, limit: 100 } },
    fetchPolicy: 'network-only',
  });

  const trips: any[] = useMemo(() => {
    return (data?.getMyItineraries?.list ?? []).map((it: any) => ({
      id:          it._id,
      title:       `${it.days}-Day ${it.destination} Itinerary`,
      destination: it.destination,
      days:        it.days,
      travelers:   `${it.people} Traveler${it.people !== 1 ? 's' : ''}`,
      budget:      it.budget,
      interests:   it.interests ?? [],
      status:      it.itineraryStatus,
      createdAt:   it.createdAt,
      coverImage:  coverForDestination(it.destination),
    }));
  }, [data]);

  const filtered = useMemo(() => {
    return trips.filter((t) => {
      const matchTab    = activeTab === 'ALL' || t.status === activeTab;
      const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) ||
                          t.destination.toLowerCase().includes(search.toLowerCase());
      return matchTab && matchSearch;
    });
  }, [trips, activeTab, search]);

  const counts = useMemo(() => ({
    ALL:    trips.length,
    SAVED:  trips.filter((t) => t.status === 'SAVED').length,
    DRAFT:  trips.filter((t) => t.status === 'DRAFT').length,
    BOOKED: trips.filter((t) => t.status === 'BOOKED').length,
  }), [trips]);

  const dashboardUser: DashboardUser = {
    fullName:    user?.memberFullName || user?.memberNick || 'Ventura Traveler',
    avatarUrl:   user?.memberImage ? `${REACT_APP_API_URL}/${user.memberImage}` : undefined,
    memberSince: 'Member',
  };

  const TABS = [
    { key: 'ALL' as const,    label: `All (${counts.ALL})`       },
    { key: 'SAVED' as const,  label: `Saved (${counts.SAVED})`   },
    { key: 'DRAFT' as const,  label: `Draft (${counts.DRAFT})`   },
    { key: 'BOOKED' as const, label: `Booked (${counts.BOOKED})` },
  ];

  return (
    <div className="shell">
      <Sidebar items={SIDEBAR_ITEMS} activeItemId="aiTrips" user={dashboardUser} />

      <main className="main">
        {/* Header */}
        <div className="atPageHeader">
          <div className="atPageHeader__left">
            <h1 className="atTitle">AI Trips</h1>
            <p className="atSubtitle">View and manage all your AI-generated trip itineraries.</p>
          </div>
          <div className="atPageHeader__right">
            <div className="atSearch">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder="Search trips..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Link href="/planner" className="atCreateBtn">
              + Create New Trip
            </Link>
          </div>
        </div>

        {/* Tabs */}
        <div className="atTabs">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              className={`atTab${activeTab === tab.key ? ' active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <div className="atEmpty"><span>✦</span><p>Loading your trips…</p></div>
        )}

        {/* Grid */}
        {!loading && (
          <div className="atGrid">
            {filtered.map((trip) => (
              <div key={trip.id} className="atCard">
                <div className="atCard__img" style={{ backgroundImage: `url(${trip.coverImage})` }}>
                  <span
                    className="atCard__badge"
                    style={{ background: STATUS_COLORS[trip.status] }}
                  >
                    {STATUS_LABELS[trip.status] ?? trip.status}
                  </span>
                  <button className="atCard__menu">···</button>
                </div>

                <div className="atCard__body">
                  <h3 className="atCard__title">{trip.title}</h3>
                  <div className="atCard__meta">
                    <span>🕐 {trip.days} Days</span>
                    <span>👥 {trip.travelers}</span>
                    <span>💵 {trip.budget}</span>
                  </div>
                  <div className="atCard__tags">
                    {trip.interests.slice(0, 3).map((tag: string) => (
                      <span key={tag} className="atCard__tag">{tag}</span>
                    ))}
                  </div>
                  <div className="atCard__date">
                    📅 Created on {formatDate(trip.createdAt)}
                  </div>
                </div>

                <div className="atCard__actions">
                  <button className="atCard__btn atCard__btn--outline">View Plan</button>
                  {trip.status === 'BOOKED' ? (
                    <button className="atCard__btn atCard__btn--amber">View Booking</button>
                  ) : (
                    <button className="atCard__btn atCard__btn--amber">Book Tours</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="atEmpty">
            <span>✦</span>
            <p>No trips found. <Link href="/planner">Create one with AI Planner →</Link></p>
          </div>
        )}
      </main>
    </div>
  );
}
