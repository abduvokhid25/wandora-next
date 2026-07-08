'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useQuery, useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import decodeJWT from 'jwt-decode';
import { getJwtToken, updateUserInfo } from '../../auth';
import { MemberType } from '../../enums/member.enum';
import { CustomJwtPayload } from '../../types/customJwtPayload';
import { REACT_APP_API_URL } from '../../config';
import AgentSidebar from './AgentSidebar';
import { GET_AGENT_STATS } from '../../../apollo/agent/query';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import BookmarkBorderRoundedIcon from '@mui/icons-material/BookmarkBorderRounded';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

const formatCurrency = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

const statusColor: Record<string, string> = {
  CONFIRMED: '#16a34a',
  PENDING: '#d97706',
  CANCELLED: '#dc2626',
  COMPLETED: '#2563eb',
};

const Stars = ({ rating }: { rating: number }) => (
  <div className="apStars">
    {[1, 2, 3, 4, 5].map((i) => (
      <StarRoundedIcon key={i} sx={{ fontSize: 14, color: i <= Math.round(rating) ? '#c9922a' : '#e5e7eb' }} />
    ))}
  </div>
);

export default function AgentDashboardPage() {
  const router = useRouter();
  const user = useReactiveVar(userVar);

  useEffect(() => {
    const jwt = getJwtToken();
    if (!jwt) { void router.replace('/login'); return; }
    const claims = decodeJWT<CustomJwtPayload>(jwt);
    if (claims.memberType !== MemberType.GUIDE) { void router.replace('/'); return; }
    updateUserInfo(jwt);
  }, [router]);

  const { data, loading, error } = useQuery(GET_AGENT_STATS, { fetchPolicy: 'network-only' });
  const stats = data?.getAgentStats;

  const agentUser = user
    ? {
        fullName: user.memberFullName || user.memberNick || 'Agent',
        nick: user.memberNick || '',
        avatarUrl: user.memberImage ? `${REACT_APP_API_URL}/${user.memberImage}` : undefined,
        memberType: user.memberType,
      }
    : undefined;

  const statCards = stats
    ? [
        { icon: <BookmarkBorderRoundedIcon />, label: 'Total Bookings', value: stats.totalBookings, trend: 12, sub: 'vs last 7 days' },
        { icon: <GroupsOutlinedIcon />, label: 'Total Customers', value: stats.totalCustomers, trend: 8, sub: 'vs last 7 days' },
        { icon: <AccountBalanceWalletOutlinedIcon />, label: 'Total Earnings', value: formatCurrency(stats.agentEarnings), trend: 15, sub: 'vs last 7 days' },
        { icon: <StarRoundedIcon />, label: 'Reviews', value: Number(stats.avgRating).toFixed(1), sub: `Based on reviews`, isRating: true },
      ]
    : [];

  return (
    <div className="apShell">
      <AgentSidebar activeId="dashboard" user={agentUser} />

      <main className="apMain">
        <div className="apHeader">
          <div>
            <h1 className="apTitle">Welcome back, {user?.memberFullName || user?.memberNick || 'Agent'}! 👋</h1>
            <p className="apSubtitle">Here&apos;s what&apos;s happening with your tours and bookings today.</p>
          </div>
        </div>

        {loading ? (
          <div className="apLoading"><span className="apSpin" /></div>
        ) : error ? (
          <div className="apError">Failed to load dashboard data. Please try again.</div>
        ) : (
          <>
            {/* Stat cards */}
            <div className="apStatGrid">
              {statCards.map((card, i) => (
                <div key={i} className="apStatCard">
                  <div className="apStatCard__icon">{card.icon}</div>
                  <div className="apStatCard__body">
                    <p className="apStatCard__label">{card.label}</p>
                    <div className="apStatCard__row">
                      <span className="apStatCard__value">{card.value}</span>
                      {(card as any).isRating && (
                        <div className="apStatCard__stars">
                          {[1,2,3,4,5].map(i => <StarRoundedIcon key={i} sx={{ fontSize: 16, color: '#c9922a' }} />)}
                        </div>
                      )}
                      {card.trend !== undefined && (
                        <span className="apStatCard__trend">
                          <TrendingUpRoundedIcon sx={{ fontSize: 14 }} /> +{card.trend}%
                        </span>
                      )}
                    </div>
                    <p className="apStatCard__sub">{card.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="apGrid2">
              {/* Recent Bookings */}
              <div className="apCard">
                <div className="apCard__header">
                  <h2 className="apCard__title">Recent Bookings</h2>
                  <a href="/agent/bookings" className="apCard__viewAll">View All</a>
                </div>
                <div className="apRecentBookings">
                  {(stats?.recentBookings ?? []).slice(0, 4).map((b: any) => (
                    <div key={b._id} className="apRbItem">
                      <div
                        className="apRbItem__img"
                        style={{ backgroundImage: b.tourData?.tourImages?.[0] ? `url(${REACT_APP_API_URL}/${b.tourData.tourImages[0]})` : 'url(/img/hero/hero-1.jpg)' }}
                      />
                      <div className="apRbItem__body">
                        <p className="apRbItem__tour">{b.tourData?.tourTitle ?? 'Tour'}</p>
                        <p className="apRbItem__customer">
                          {b.memberData?.memberFullName || b.memberData?.memberNick || 'Customer'}
                        </p>
                        <p className="apRbItem__date">{formatDate(b.travelDate)} · {b.guestCount} {b.guestCount === 1 ? 'Person' : 'People'}</p>
                      </div>
                      <div className="apRbItem__right">
                        <span className="apRbItem__amount">{formatCurrency(b.totalAmount)}</span>
                        <span className="apRbItem__status" style={{ color: statusColor[b.bookingStatus] ?? '#6b7280' }}>
                          {b.bookingStatus}
                        </span>
                      </div>
                    </div>
                  ))}
                  {!(stats?.recentBookings?.length) && (
                    <p className="apEmpty">No recent bookings yet.</p>
                  )}
                </div>
              </div>

              {/* Recent Reviews */}
              <div className="apCard">
                <div className="apCard__header">
                  <h2 className="apCard__title">Recent Reviews</h2>
                  <a href="/agent/reviews" className="apCard__viewAll">View All</a>
                </div>
                <div className="apRecentReviews">
                  {(stats?.recentReviews ?? []).slice(0, 3).map((r: any) => (
                    <div key={r._id} className="apRvItem">
                      <div
                        className="apRvItem__avatar"
                        style={{
                          backgroundImage: r.memberData?.memberImage
                            ? `url(${REACT_APP_API_URL}/${r.memberData.memberImage})`
                            : 'url(/img/profile/defaultUser.svg)',
                        }}
                      />
                      <div className="apRvItem__body">
                        <div className="apRvItem__top">
                          <span className="apRvItem__name">{r.memberData?.memberFullName || r.memberData?.memberNick || 'Customer'}</span>
                          <Stars rating={r.reviewRating} />
                        </div>
                        <p className="apRvItem__tour">{r.tourData?.tourTitle ?? 'Tour'} · {formatDate(r.createdAt)}</p>
                        <p className="apRvItem__text">{r.reviewContent}</p>
                        <span className="apRvItem__status" style={{ color: r.reviewStatus === 'ACTIVE' ? '#16a34a' : '#d97706' }}>
                          {r.reviewStatus === 'ACTIVE' ? 'Published' : 'Pending'}
                        </span>
                      </div>
                    </div>
                  ))}
                  {!(stats?.recentReviews?.length) && (
                    <p className="apEmpty">No reviews yet.</p>
                  )}
                </div>
              </div>
            </div>

            {/* Top Tours */}
            <div className="apCard">
              <div className="apCard__header">
                <h2 className="apCard__title">My Top Performing Tours</h2>
                <a href="/agent/tours" className="apCard__viewAll">View All</a>
              </div>
              <div className="apTopTours">
                {(stats?.topTours ?? []).slice(0, 3).map((t: any, idx: number) => (
                  <div key={t._id} className="apTopTour">
                    <div className="apTopTour__rank">
                      {idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'}
                    </div>
                    <div
                      className="apTopTour__img"
                      style={{ backgroundImage: t.tourImages?.[0] ? `url(${REACT_APP_API_URL}/${t.tourImages[0]})` : 'url(/img/hero/hero-1.jpg)' }}
                    />
                    <div className="apTopTour__body">
                      <p className="apTopTour__name">{t.tourTitle}</p>
                      <p className="apTopTour__dest">{t.tourDestination}</p>
                    </div>
                    <div className="apTopTour__stats">
                      <span className="apTopTour__stat"><strong>{t.bookingCount ?? 0}</strong><br />Bookings</span>
                      <span className="apTopTour__stat"><strong>{formatCurrency(t.tourPrice * (t.bookingCount ?? 0) * 0.7)}</strong><br />Earnings</span>
                      <span className="apTopTour__stat">
                        <strong>{Number(t.tourRating ?? 0).toFixed(1)}</strong>
                        <StarRoundedIcon sx={{ fontSize: 13, color: '#c9922a', verticalAlign: 'middle' }} />
                        <br />Rating
                      </span>
                    </div>
                  </div>
                ))}
                {!(stats?.topTours?.length) && (
                  <p className="apEmpty">No tour data yet.</p>
                )}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
