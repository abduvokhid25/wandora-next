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
import { GET_AGENT_TOURS } from '../../../apollo/agent/query';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import AddRoundedIcon from '@mui/icons-material/AddRounded';

const STATUS_TABS = [
  { label: 'All Tours', value: undefined },
  { label: 'Published', value: 'ACTIVE' },
  { label: 'Pending', value: 'PAUSED' },
  { label: 'Inactive', value: 'DELETE' },
];

const statusBadgeClass: Record<string, string> = {
  ACTIVE: 'apBadge--green',
  PAUSED: 'apBadge--amber',
  DELETE: 'apBadge--red',
};

const statusLabel: Record<string, string> = {
  ACTIVE: 'Published',
  PAUSED: 'Pending',
  DELETE: 'Inactive',
};

const formatCurrency = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export default function AgentToursPage() {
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

  const { data, loading, error } = useQuery(GET_AGENT_TOURS, {
    variables: { input: { page, limit: 10, search: { tourStatus: activeStatus } } },
    fetchPolicy: 'network-only',
  });

  const tours: any[] = data?.getAgentTours?.list ?? [];
  const total: number = data?.getAgentTours?.metaCounter?.[0]?.total ?? 0;
  const totalPages = Math.ceil(total / 10);

  const agentUser = user
    ? { fullName: user.memberFullName || user.memberNick || 'Agent', nick: user.memberNick || '', avatarUrl: user.memberImage ? `${REACT_APP_API_URL}/${user.memberImage}` : undefined, memberType: user.memberType }
    : undefined;

  return (
    <div className="apShell">
      <AgentSidebar activeId="tours" user={agentUser} />

      <main className="apMain">
        <div className="apHeader">
          <div>
            <h1 className="apTitle">My Tours</h1>
            <p className="apSubtitle">Manage all tours and experiences that you created.</p>
          </div>
          <div className="apHeader__actions">
            <button className="apBtn apBtn--primary">
              <AddRoundedIcon sx={{ fontSize: 16 }} /> Add New Tour
            </button>
          </div>
        </div>

        {/* Stats row */}
        <div className="apStatRow">
          <div className="apStatRowCard">
            <span className="apStatRowCard__icon apStatRowCard__icon--blue">✦</span>
            <div>
              <p className="apStatRowCard__label">Total Tours</p>
              <p className="apStatRowCard__value">{total}</p>
              <p className="apStatRowCard__sub">All tours</p>
            </div>
          </div>
          <div className="apStatRowCard">
            <span className="apStatRowCard__icon apStatRowCard__icon--green">✓</span>
            <div>
              <p className="apStatRowCard__label">Published</p>
              <p className="apStatRowCard__value">{tours.filter(t => t.tourStatus === 'ACTIVE').length}</p>
              <p className="apStatRowCard__sub">Active and visible</p>
            </div>
          </div>
          <div className="apStatRowCard">
            <span className="apStatRowCard__icon apStatRowCard__icon--amber">⏳</span>
            <div>
              <p className="apStatRowCard__label">Pending</p>
              <p className="apStatRowCard__value">{tours.filter(t => t.tourStatus === 'PAUSED').length}</p>
              <p className="apStatRowCard__sub">Waiting for approval</p>
            </div>
          </div>
          <div className="apStatRowCard">
            <span className="apStatRowCard__icon apStatRowCard__icon--red">✕</span>
            <div>
              <p className="apStatRowCard__label">Inactive</p>
              <p className="apStatRowCard__value">{tours.filter(t => t.tourStatus === 'DELETE').length}</p>
              <p className="apStatRowCard__sub">Not active</p>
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
            <div className="apError">Failed to load tours. Please try again.</div>
          ) : (
            <table className="apTable">
              <thead>
                <tr>
                  <th>Tour</th>
                  <th>Destination</th>
                  <th>Duration</th>
                  <th>Price</th>
                  <th>Bookings</th>
                  <th>Rating</th>
                  <th>Status</th>
                  <th>Created At</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tours.map((tour: any) => (
                  <tr key={tour._id}>
                    <td>
                      <div className="apTable__tourCell">
                        <div
                          className="apTable__tourImg"
                          style={{ backgroundImage: tour.tourImages?.[0] ? `url(${REACT_APP_API_URL}/${tour.tourImages[0]})` : 'url(/img/hero/hero-1.jpg)' }}
                        />
                        <div>
                          <p className="apTable__tourName">{tour.tourTitle}</p>
                          <p className="apTable__tourId">ID: #T-{tour._id?.toString().slice(-4)}</p>
                        </div>
                      </div>
                    </td>
                    <td>{tour.tourDestination}</td>
                    <td>{tour.tourDuration} Days</td>
                    <td>{formatCurrency(tour.tourPrice)}</td>
                    <td>{tour.bookingCount ?? 0}</td>
                    <td>
                      <div className="apTable__rating">
                        {Number(tour.tourRating ?? 0).toFixed(1)}
                        <StarRoundedIcon sx={{ fontSize: 14, color: '#c9922a' }} />
                      </div>
                    </td>
                    <td>
                      <span className={`apBadge ${statusBadgeClass[tour.tourStatus] ?? ''}`}>
                        {statusLabel[tour.tourStatus] ?? tour.tourStatus}
                      </span>
                    </td>
                    <td>{formatDate(tour.createdAt)}</td>
                    <td>
                      <div className="apTable__actions">
                        <button className="apIconBtn" title="View"><VisibilityOutlinedIcon sx={{ fontSize: 16 }} /></button>
                        <button className="apIconBtn" title="Edit"><EditOutlinedIcon sx={{ fontSize: 16 }} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {tours.length === 0 && (
                  <tr>
                    <td colSpan={9} className="apTable__empty">No tours found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          )}

          {totalPages > 1 && (
            <div className="apPagination">
              <span className="apPagination__info">
                Showing {(page - 1) * 10 + 1} to {Math.min(page * 10, total)} of {total} tours
              </span>
              <div className="apPagination__pages">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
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
