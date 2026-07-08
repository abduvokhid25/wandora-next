'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useQuery, useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import decodeJWT from 'jwt-decode';
import { getJwtToken, updateUserInfo } from '../../auth';
import { MemberType } from '../../enums/member.enum';
import { CustomJwtPayload } from '../../types/customJwtPayload';
import { REACT_APP_API_URL } from '../../config';
import AgentSidebar from './AgentSidebar';
import { GET_AGENT_BOOKINGS } from '../../../apollo/agent/query';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded';

const STATUS_TABS = [
  { label: 'All', value: undefined },
  { label: 'Confirmed', value: 'CONFIRMED' },
  { label: 'Pending', value: 'PENDING' },
  { label: 'Cancelled', value: 'CANCELLED' },
  { label: 'Completed', value: 'COMPLETED' },
];

const statusBadgeClass: Record<string, string> = {
  CONFIRMED: 'apBadge--green',
  PENDING: 'apBadge--amber',
  CANCELLED: 'apBadge--red',
  COMPLETED: 'apBadge--blue',
};

const payBadgeClass: Record<string, string> = {
  PAID: 'apBadge--green',
  UNPAID: 'apBadge--red',
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

const formatCurrency = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

export default function AgentBookingsPage() {
  const router = useRouter();
  const user = useReactiveVar(userVar);
  const [activeStatus, setActiveStatus] = useState<string | undefined>(undefined);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const jwt = getJwtToken();
    if (!jwt) { void router.replace('/login'); return; }
    const claims = decodeJWT<CustomJwtPayload>(jwt);
    if (claims.memberType !== MemberType.GUIDE) { void router.replace('/'); return; }
    updateUserInfo(jwt);
  }, [router]);

  const { data, loading, error } = useQuery(GET_AGENT_BOOKINGS, {
    variables: { input: { page, limit: 10, bookingStatus: activeStatus } },
    fetchPolicy: 'network-only',
  });

  const bookings: any[] = data?.getAgentBookings?.list ?? [];
  const total: number = data?.getAgentBookings?.metaCounter ?? 0;
  const totalPages = Math.ceil(total / 10);

  const confirmed = bookings.filter(b => b.bookingStatus === 'CONFIRMED').length;
  const pending = bookings.filter(b => b.bookingStatus === 'PENDING').length;
  const cancelled = bookings.filter(b => b.bookingStatus === 'CANCELLED').length;
  const revenue = bookings.filter(b => b.bookingStatus !== 'CANCELLED').reduce((s: number, b: any) => s + (b.totalAmount ?? 0), 0);

  const agentUser = user
    ? { fullName: user.memberFullName || user.memberNick || 'Agent', nick: user.memberNick || '', avatarUrl: user.memberImage ? `${REACT_APP_API_URL}/${user.memberImage}` : undefined, memberType: user.memberType }
    : undefined;

  return (
    <div className="apShell">
      <AgentSidebar activeId="bookings" user={agentUser} />

      <main className="apMain">
        <div className="apHeader">
          <div>
            <h1 className="apTitle">Bookings</h1>
            <p className="apSubtitle">View and manage all bookings for your tours.</p>
          </div>
        </div>

        {/* Stats row */}
        <div className="apStatRow">
          <div className="apStatRowCard">
            <span className="apStatRowCard__icon apStatRowCard__icon--blue">📋</span>
            <div>
              <p className="apStatRowCard__label">Total Bookings</p>
              <p className="apStatRowCard__value">{total}</p>
              <p className="apStatRowCard__sub">All time</p>
            </div>
          </div>
          <div className="apStatRowCard">
            <span className="apStatRowCard__icon apStatRowCard__icon--green">✓</span>
            <div>
              <p className="apStatRowCard__label">Confirmed</p>
              <p className="apStatRowCard__value">{confirmed}</p>
              <p className="apStatRowCard__sub">{total ? Math.round(confirmed / total * 100) : 0}% of total</p>
            </div>
          </div>
          <div className="apStatRowCard">
            <span className="apStatRowCard__icon apStatRowCard__icon--amber">⏳</span>
            <div>
              <p className="apStatRowCard__label">Pending</p>
              <p className="apStatRowCard__value">{pending}</p>
              <p className="apStatRowCard__sub">{total ? Math.round(pending / total * 100) : 0}% of total</p>
            </div>
          </div>
          <div className="apStatRowCard">
            <span className="apStatRowCard__icon apStatRowCard__icon--red">✕</span>
            <div>
              <p className="apStatRowCard__label">Cancelled</p>
              <p className="apStatRowCard__value">{cancelled}</p>
              <p className="apStatRowCard__sub">{total ? Math.round(cancelled / total * 100) : 0}% of total</p>
            </div>
          </div>
          <div className="apStatRowCard apStatRowCard--wide">
            <span className="apStatRowCard__icon apStatRowCard__icon--green">💰</span>
            <div>
              <p className="apStatRowCard__label">Total Revenue</p>
              <p className="apStatRowCard__value">{formatCurrency(revenue)}</p>
              <p className="apStatRowCard__sub">All time</p>
            </div>
          </div>
        </div>

        {/* Status tabs */}
        <div className="apTabs">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.label}
              className={`apTab${activeStatus === tab.value ? ' apTab--active' : ''}`}
              onClick={() => { setActiveStatus(tab.value); setPage(1); }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="apCard apCard--table">
          {loading ? (
            <div className="apLoading"><span className="apSpin" /></div>
          ) : error ? (
            <div className="apError">Failed to load bookings. Please try again.</div>
          ) : (
            <table className="apTable">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Tour</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Travel Date</th>
                  <th>Guests</th>
                  <th>Amount</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b: any) => (
                  <tr key={b._id}>
                    <td>
                      <span className="apTable__bookingId">#{b._id?.toString().slice(-5).toUpperCase()}</span>
                    </td>
                    <td>
                      <div className="apTable__tourCell">
                        <div
                          className="apTable__tourImg"
                          style={{ backgroundImage: b.tourData?.tourImages?.[0] ? `url(${REACT_APP_API_URL}/${b.tourData.tourImages[0]})` : 'url(/img/hero/hero-1.jpg)' }}
                        />
                        <span className="apTable__tourName">{b.tourData?.tourTitle ?? 'Tour'}</span>
                      </div>
                    </td>
                    <td>
                      <div className="apTable__customerCell">
                        <div
                          className="apTable__avatar"
                          style={{ backgroundImage: b.memberData?.memberImage ? `url(${REACT_APP_API_URL}/${b.memberData.memberImage})` : 'url(/img/profile/defaultUser.svg)' }}
                        />
                        <div>
                          <p className="apTable__customerName">{b.memberData?.memberFullName || b.memberData?.memberNick || 'Customer'}</p>
                          <p className="apTable__customerSub">{b.memberData?.memberPhone || ''}</p>
                        </div>
                      </div>
                    </td>
                    <td>{formatDate(b.createdAt)}</td>
                    <td>{formatDate(b.travelDate)}</td>
                    <td>{b.guestCount} {b.guestCount === 1 ? 'Adult' : 'Adults'}</td>
                    <td><strong>{formatCurrency(b.totalAmount)}</strong></td>
                    <td>
                      <span className={`apBadge ${payBadgeClass[b.paymentStatus] ?? ''}`}>{b.paymentStatus}</span>
                    </td>
                    <td>
                      <span className={`apBadge ${statusBadgeClass[b.bookingStatus] ?? ''}`}>{b.bookingStatus}</span>
                    </td>
                    <td>
                      <div className="apTable__actions">
                        <button className="apIconBtn" title="View"><VisibilityOutlinedIcon sx={{ fontSize: 16 }} /></button>
                        <button className="apIconBtn" title="Message"><ChatBubbleOutlineRoundedIcon sx={{ fontSize: 16 }} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {bookings.length === 0 && (
                  <tr>
                    <td colSpan={10} className="apTable__empty">No bookings found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          )}

          {totalPages > 1 && (
            <div className="apPagination">
              <span className="apPagination__info">
                Showing {(page - 1) * 10 + 1} to {Math.min(page * 10, total)} of {total} bookings
              </span>
              <div className="apPagination__pages">
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    className={`apPagination__page${p === page ? ' apPagination__page--active' : ''}`}
                    onClick={() => setPage(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
