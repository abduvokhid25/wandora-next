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
import { GET_AGENT_CUSTOMERS } from '../../../apollo/agent/query';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';

const formatDate = (iso: string) =>
  iso ? new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—';

const formatCurrency = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

export default function AgentCustomersPage() {
  const router = useRouter();
  const user = useReactiveVar(userVar);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const jwt = getJwtToken();
    if (!jwt) { void router.replace('/login'); return; }
    const claims = decodeJWT<CustomJwtPayload>(jwt);
    if (claims.memberType !== MemberType.GUIDE) { void router.replace('/'); return; }
    updateUserInfo(jwt);
  }, [router]);

  const { data, loading, error } = useQuery(GET_AGENT_CUSTOMERS, {
    variables: { page, limit: 10 },
    fetchPolicy: 'network-only',
  });

  const customers: any[] = data?.getAgentCustomers?.list ?? [];
  const total: number = data?.getAgentCustomers?.metaCounter ?? 0;
  const totalPages = Math.ceil(total / 10);

  const totalSpent = customers.reduce((s: number, c: any) => s + (c.totalSpent ?? 0), 0);
  const repeatCustomers = customers.filter((c: any) => c.totalBookings > 1).length;

  const agentUser = user
    ? { fullName: user.memberFullName || user.memberNick || 'Agent', nick: user.memberNick || '', avatarUrl: user.memberImage ? `${REACT_APP_API_URL}/${user.memberImage}` : undefined, memberType: user.memberType }
    : undefined;

  return (
    <div className="apShell">
      <AgentSidebar activeId="customers" user={agentUser} />

      <main className="apMain">
        <div className="apHeader">
          <div>
            <h1 className="apTitle">Customers</h1>
            <p className="apSubtitle">View and manage customers who booked your tours.</p>
          </div>
        </div>

        {/* Stats row */}
        <div className="apStatRow">
          <div className="apStatRowCard">
            <span className="apStatRowCard__icon apStatRowCard__icon--blue">👥</span>
            <div>
              <p className="apStatRowCard__label">Total Customers</p>
              <p className="apStatRowCard__value">{total}</p>
              <p className="apStatRowCard__sub">All time</p>
            </div>
          </div>
          <div className="apStatRowCard">
            <span className="apStatRowCard__icon apStatRowCard__icon--green">✨</span>
            <div>
              <p className="apStatRowCard__label">New This Month</p>
              <p className="apStatRowCard__value">—</p>
              <p className="apStatRowCard__sub">Current month</p>
            </div>
          </div>
          <div className="apStatRowCard">
            <span className="apStatRowCard__icon apStatRowCard__icon--amber">⭐</span>
            <div>
              <p className="apStatRowCard__label">Repeat Customers</p>
              <p className="apStatRowCard__value">{repeatCustomers}</p>
              <p className="apStatRowCard__sub">{total ? Math.round(repeatCustomers / total * 100) : 0}% of total</p>
            </div>
          </div>
          <div className="apStatRowCard">
            <span className="apStatRowCard__icon apStatRowCard__icon--green">💰</span>
            <div>
              <p className="apStatRowCard__label">Total Revenue</p>
              <p className="apStatRowCard__value">{formatCurrency(totalSpent)}</p>
              <p className="apStatRowCard__sub">From customers</p>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="apCard apCard--table">
          {loading ? (
            <div className="apLoading"><span className="apSpin" /></div>
          ) : error ? (
            <div className="apError">Failed to load customers. Please try again.</div>
          ) : (
            <table className="apTable">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Total Bookings</th>
                  <th>Total Spent</th>
                  <th>Last Booking</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c: any, i: number) => (
                  <tr key={c.memberId?.toString() ?? i}>
                    <td>
                      <div className="apTable__customerCell">
                        <div
                          className="apTable__avatar"
                          style={{ backgroundImage: c.memberImage ? `url(${REACT_APP_API_URL}/${c.memberImage})` : 'url(/img/profile/defaultUser.svg)' }}
                        />
                        <div>
                          <p className="apTable__customerName">{c.memberFullName || c.memberNick || 'Customer'}</p>
                          <p className="apTable__customerSub">ID: #C-{c.memberId?.toString().slice(-4)}</p>
                        </div>
                      </div>
                    </td>
                    <td>{c.totalBookings}</td>
                    <td><strong>{formatCurrency(c.totalSpent ?? 0)}</strong></td>
                    <td>{formatDate(c.lastBookingDate)}</td>
                    <td>
                      <span className={`apBadge ${c.totalBookings > 0 ? 'apBadge--green' : 'apBadge--gray'}`}>
                        {c.totalBookings > 0 ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      <div className="apTable__actions">
                        <button className="apIconBtn" title="View"><VisibilityOutlinedIcon sx={{ fontSize: 16 }} /></button>
                        <button className="apIconBtn" title="Message"><MailOutlineRoundedIcon sx={{ fontSize: 16 }} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {customers.length === 0 && (
                  <tr>
                    <td colSpan={6} className="apTable__empty">No customers found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          )}

          {totalPages > 1 && (
            <div className="apPagination">
              <span className="apPagination__info">
                Showing {(page - 1) * 10 + 1} to {Math.min(page * 10, total)} of {total} customers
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
