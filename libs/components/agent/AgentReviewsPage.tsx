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
import { GET_AGENT_REVIEWS } from '../../../apollo/agent/query';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

const Stars = ({ rating }: { rating: number }) => (
  <div className="apStars">
    {[1, 2, 3, 4, 5].map((i) =>
      i <= Math.round(rating)
        ? <StarRoundedIcon key={i} sx={{ fontSize: 14, color: '#c9922a' }} />
        : <StarBorderRoundedIcon key={i} sx={{ fontSize: 14, color: '#d1d5db' }} />
    )}
  </div>
);

export default function AgentReviewsPage() {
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

  const { data, loading, error } = useQuery(GET_AGENT_REVIEWS, {
    variables: { input: { page, limit: 10 } },
    fetchPolicy: 'network-only',
  });

  const reviews: any[] = data?.getAgentReviews?.list ?? [];
  const total: number = data?.getAgentReviews?.metaCounter ?? 0;
  const totalPages = Math.ceil(total / 10);

  const avgRating = reviews.length
    ? (reviews.reduce((s: number, r: any) => s + r.reviewRating, 0) / reviews.length).toFixed(1)
    : '0.0';
  const published = reviews.filter(r => r.reviewStatus === 'ACTIVE').length;
  const pending = reviews.filter(r => r.reviewStatus !== 'ACTIVE' && r.reviewStatus !== 'DELETE').length;
  const hidden = reviews.filter(r => r.reviewStatus === 'DELETE').length;

  const agentUser = user
    ? { fullName: user.memberFullName || user.memberNick || 'Agent', nick: user.memberNick || '', avatarUrl: user.memberImage ? `${REACT_APP_API_URL}/${user.memberImage}` : undefined, memberType: user.memberType }
    : undefined;

  return (
    <div className="apShell">
      <AgentSidebar activeId="reviews" user={agentUser} />

      <main className="apMain">
        <div className="apHeader">
          <div>
            <h1 className="apTitle">Reviews</h1>
            <p className="apSubtitle">See what customers say about your tours and manage reviews.</p>
          </div>
        </div>

        {/* Stats row */}
        <div className="apStatRow">
          <div className="apStatRowCard">
            <span className="apStatRowCard__icon apStatRowCard__icon--amber">⭐</span>
            <div>
              <p className="apStatRowCard__label">Average Rating</p>
              <p className="apStatRowCard__value">{avgRating}</p>
              <p className="apStatRowCard__sub">Based on {total} reviews</p>
            </div>
          </div>
          <div className="apStatRowCard">
            <span className="apStatRowCard__icon apStatRowCard__icon--blue">📊</span>
            <div>
              <p className="apStatRowCard__label">Total Reviews</p>
              <p className="apStatRowCard__value">{total}</p>
              <p className="apStatRowCard__sub">All time</p>
            </div>
          </div>
          <div className="apStatRowCard">
            <span className="apStatRowCard__icon apStatRowCard__icon--green">✓</span>
            <div>
              <p className="apStatRowCard__label">Published</p>
              <p className="apStatRowCard__value">{published}</p>
              <p className="apStatRowCard__sub">{total ? Math.round(published / total * 100) : 0}% of total</p>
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
            <span className="apStatRowCard__icon apStatRowCard__icon--red">🚫</span>
            <div>
              <p className="apStatRowCard__label">Hidden</p>
              <p className="apStatRowCard__value">{hidden}</p>
              <p className="apStatRowCard__sub">{total ? Math.round(hidden / total * 100) : 0}% of total</p>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="apCard apCard--table">
          {loading ? (
            <div className="apLoading"><span className="apSpin" /></div>
          ) : error ? (
            <div className="apError">Failed to load reviews. Please try again.</div>
          ) : (
            <table className="apTable">
              <thead>
                <tr>
                  <th>Review</th>
                  <th>Tour</th>
                  <th>Customer</th>
                  <th>Rating</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {reviews.map((r: any) => (
                  <tr key={r._id}>
                    <td>
                      <p className="apTable__reviewText">{r.reviewContent}</p>
                    </td>
                    <td>
                      <div className="apTable__tourCell">
                        <div
                          className="apTable__tourImg"
                          style={{ backgroundImage: r.tourData?.tourImages?.[0] ? `url(${REACT_APP_API_URL}/${r.tourData.tourImages[0]})` : 'url(/img/hero/hero-1.jpg)' }}
                        />
                        <span className="apTable__tourName">{r.tourData?.tourTitle ?? 'Tour'}</span>
                      </div>
                    </td>
                    <td>
                      <div className="apTable__customerCell">
                        <div
                          className="apTable__avatar"
                          style={{ backgroundImage: r.memberData?.memberImage ? `url(${REACT_APP_API_URL}/${r.memberData.memberImage})` : 'url(/img/profile/defaultUser.svg)' }}
                        />
                        <div>
                          <p className="apTable__customerName">{r.memberData?.memberFullName || r.memberData?.memberNick || 'Customer'}</p>
                        </div>
                      </div>
                    </td>
                    <td><Stars rating={r.reviewRating} /></td>
                    <td>{formatDate(r.createdAt)}</td>
                    <td>
                      <span className={`apBadge ${r.reviewStatus === 'ACTIVE' ? 'apBadge--green' : r.reviewStatus === 'DELETE' ? 'apBadge--red' : 'apBadge--amber'}`}>
                        {r.reviewStatus === 'ACTIVE' ? 'Published' : r.reviewStatus === 'DELETE' ? 'Hidden' : 'Pending'}
                      </span>
                    </td>
                    <td>
                      <div className="apTable__actions">
                        <button className="apIconBtn"><VisibilityOutlinedIcon sx={{ fontSize: 16 }} /></button>
                        <button className="apIconBtn"><EditOutlinedIcon sx={{ fontSize: 16 }} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {reviews.length === 0 && (
                  <tr>
                    <td colSpan={7} className="apTable__empty">No reviews found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          )}

          {totalPages > 1 && (
            <div className="apPagination">
              <span className="apPagination__info">
                Showing {(page - 1) * 10 + 1} to {Math.min(page * 10, total)} of {total} reviews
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
