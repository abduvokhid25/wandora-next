'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import { useQuery, useMutation, useLazyQuery, useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import { getJwtToken, updateUserInfo } from '../../auth';
import { REACT_APP_API_URL } from '../../config';
import Sidebar from './Sidebar';
import { SIDEBAR_ITEMS } from './sidebarItems';
import { DashboardUser } from '../../types/dashboard/dashboard';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';
import ThumbUpRoundedIcon from '@mui/icons-material/ThumbUpRounded';
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import { GET_MY_REVIEWS, GET_COMMENTS } from '../../../apollo/user/query';
import { UPDATE_REVIEW, LIKE_TARGET_REVIEW, DELETE_REVIEW, CREATE_COMMENT } from '../../../apollo/user/mutation';

/* ─── Stars display ─── */
const Stars = ({ rating }: { rating: number }) => (
  <div className="rvStars">
    {[1,2,3,4,5].map((i) =>
      i <= rating
        ? <StarRoundedIcon key={i} className="rvStar rvStar--filled" />
        : <StarBorderRoundedIcon key={i} className="rvStar" />
    )}
  </div>
);

/* ─── Star picker (edit modal) ─── */
const StarPicker = ({ value, onChange }: { value: number; onChange: (v: number) => void }) => (
  <div className="rvStarPicker">
    {[1,2,3,4,5].map((i) => (
      <button key={i} type="button" onClick={() => onChange(i)} className="rvStarPicker__btn">
        {i <= value
          ? <StarRoundedIcon className="rvStar rvStar--filled" />
          : <StarBorderRoundedIcon className="rvStar" />}
      </button>
    ))}
  </div>
);

/* ─── Comments sub-section ─── */
function ReviewComments({ reviewId }: { reviewId: string }) {
  const user = useReactiveVar(userVar);
  const [text, setText] = useState('');

  const { data, refetch } = useQuery(GET_COMMENTS, {
    variables: { input: { page: 1, limit: 20, search: { commentRefId: reviewId } } },
    fetchPolicy: 'network-only',
  });

  const [createComment, { loading: sending }] = useMutation(CREATE_COMMENT, {
    onCompleted: () => { setText(''); refetch(); },
  });

  const comments: any[] = data?.getComments?.list ?? [];

  const handleSend = async () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    await createComment({
      variables: {
        input: { commentGroup: 'REVIEW', commentContent: trimmed, commentRefId: reviewId },
      },
    });
  };

  return (
    <div className="rvComments">
      {comments.length === 0 && (
        <p className="rvComments__empty">No comments yet. Be the first!</p>
      )}
      {comments.map((c: any) => (
        <div key={c._id} className="rvComment">
          <div
            className="rvComment__avatar"
            style={{
              backgroundImage: c.memberData?.memberImage
                ? `url(${REACT_APP_API_URL}/${c.memberData.memberImage})`
                : 'url(/img/profile/defaultUser.svg)',
            }}
          />
          <div className="rvComment__body">
            <span className="rvComment__nick">{c.memberData?.memberNick ?? 'User'}</span>
            <p className="rvComment__text">{c.commentContent}</p>
          </div>
        </div>
      ))}

      {user?._id && (
        <div className="rvCommentForm">
          <input
            className="rvCommentForm__input"
            placeholder="Write a comment…"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
          />
          <button className="rvCommentForm__send" onClick={handleSend} disabled={sending || !text.trim()}>
            <SendRoundedIcon />
          </button>
        </div>
      )}
    </div>
  );
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

/* ─── Main page ─── */
export default function ReviewsPage() {
  const router = useRouter();
  const user   = useReactiveVar(userVar);

  // Edit modal state
  const [editTarget,  setEditTarget]  = useState<any | null>(null);
  const [editContent, setEditContent] = useState('');
  const [editRating,  setEditRating]  = useState(5);

  // Expanded comments
  const [openComments, setOpenComments] = useState<string | null>(null);

  // Optimistic like tracking
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [localLikes, setLocalLikes] = useState<Record<string, number>>({});

  useEffect(() => {
    const jwt = getJwtToken();
    if (jwt) { updateUserInfo(jwt); return; }
    void router.replace('/login');
  }, [router]);

  const { data, loading, refetch } = useQuery(GET_MY_REVIEWS, {
    variables: { input: { page: 1, limit: 100 } },
    fetchPolicy: 'network-only',
  });

  const reviews: any[] = data?.getMyReviews?.list ?? [];

  const avgRating = useMemo(() => {
    if (!reviews.length) return '0.0';
    return (reviews.reduce((s: number, r: any) => s + r.reviewRating, 0) / reviews.length).toFixed(1);
  }, [reviews]);

  /* ─── Mutations ─── */
  const [updateReview, { loading: updating }] = useMutation(UPDATE_REVIEW, {
    onCompleted: () => { setEditTarget(null); refetch(); },
  });

  const [likeReview] = useMutation(LIKE_TARGET_REVIEW);

  const [deleteReview] = useMutation(DELETE_REVIEW, {
    onCompleted: () => refetch(),
  });

  /* ─── Handlers ─── */
  const openEdit = (review: any) => {
    setEditTarget(review);
    setEditContent(review.reviewContent);
    setEditRating(review.reviewRating);
  };

  const handleUpdate = async () => {
    if (!editTarget) return;
    await updateReview({
      variables: { input: { _id: editTarget._id, reviewContent: editContent, reviewRating: editRating } },
    });
  };

  const handleLike = async (reviewId: string, currentLikes: number) => {
    if (!user?._id) return;
    const wasLiked = likedIds.has(reviewId);
    setLikedIds((prev) => {
      const next = new Set(prev);
      wasLiked ? next.delete(reviewId) : next.add(reviewId);
      return next;
    });
    setLocalLikes((prev) => ({ ...prev, [reviewId]: (prev[reviewId] ?? currentLikes) + (wasLiked ? -1 : 1) }));
    await likeReview({ variables: { reviewId } });
  };

  const handleDelete = async (reviewId: string) => {
    if (!confirm('Delete this review?')) return;
    await deleteReview({ variables: { reviewId } });
  };

  const dashboardUser: DashboardUser = {
    fullName:    user?.memberFullName || user?.memberNick || 'Ventura Traveler',
    avatarUrl:   user?.memberImage ? `${REACT_APP_API_URL}/${user.memberImage}` : undefined,
    memberSince: 'Member',
  };

  return (
    <div className="shell">
      <Sidebar items={SIDEBAR_ITEMS} activeItemId="reviews" user={dashboardUser} />

      <main className="main">
        {/* Header */}
        <div className="rvHeader">
          <div className="rvHeader__left">
            <h1 className="rvTitle">My Reviews</h1>
            <p className="rvSubtitle">See all the reviews you&apos;ve written for tours and experiences.</p>
          </div>
          <div className="rvStats">
            <div className="rvStat">
              <strong>{reviews.length}</strong>
              <StarBorderRoundedIcon className="rvStat__icon" />
              <span>Total Reviews</span>
            </div>
            <div className="rvStat">
              <strong>{avgRating}</strong>
              <StarRoundedIcon className="rvStat__icon rvStat__icon--amber" />
              <span>Average Rating</span>
            </div>
            <div className="rvStat">
              <strong>{reviews.reduce((s: number, r: any) => s + (r.reviewLikes ?? 0), 0)}</strong>
              <ThumbUpOutlinedIcon className="rvStat__icon rvStat__icon--green" />
              <span>Helpful Votes</span>
            </div>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="rvEmpty">
            <span className="rvEmpty__icon">✦</span>
            <p className="rvEmpty__title">Loading your reviews…</p>
          </div>
        )}

        {/* List */}
        {!loading && reviews.length > 0 && (
          <div className="rvList">
            {reviews.map((review: any) => {
              const tourTitle  = review.tourData?.tourTitle ?? 'Tour';
              const tourImage  = review.tourData?.tourImages?.[0]
                ? `${REACT_APP_API_URL}/${review.tourData.tourImages[0]}`
                : '/img/hero/hero-1.jpg';
              const isLiked    = likedIds.has(review._id);
              const likeCount  = localLikes[review._id] ?? review.reviewLikes ?? 0;
              const isCommOpen = openComments === review._id;

              return (
                <div key={review._id} className="rvItem">
                  <div className="rvItem__img" style={{ backgroundImage: `url(${tourImage})` }} />
                  <div className="rvItem__body">
                    <div className="rvItem__top">
                      <div>
                        <h3 className="rvItem__tour">{tourTitle}</h3>
                        <div className="rvItem__meta">
                          <span className="rvItem__date">{formatDate(review.createdAt)}</span>
                          <span
                            className="rvItem__status"
                            style={{ color: review.reviewStatus === 'ACTIVE' ? '#2a9a4a' : '#c9922a' }}
                          >
                            · {review.reviewStatus === 'ACTIVE' ? 'Published' : 'Pending'}
                          </span>
                        </div>
                      </div>
                      <Stars rating={review.reviewRating} />
                    </div>

                    <p className="rvItem__text">{review.reviewContent}</p>

                    <div className="rvItem__bottom">
                      {/* Like & Comment counts */}
                      <div className="rvItem__votes">
                        <button
                          className={`rvVoteBtn${isLiked ? ' rvVoteBtn--liked' : ''}`}
                          onClick={() => handleLike(review._id, review.reviewLikes ?? 0)}
                        >
                          {isLiked
                            ? <ThumbUpRoundedIcon />
                            : <ThumbUpOutlinedIcon />}
                          {likeCount}
                        </button>
                        <button
                          className={`rvVoteBtn${isCommOpen ? ' rvVoteBtn--active' : ''}`}
                          onClick={() => setOpenComments(isCommOpen ? null : review._id)}
                        >
                          <ChatBubbleOutlineRoundedIcon />
                          Comments
                        </button>
                      </div>

                      {/* Actions */}
                      <div className="rvItem__actions">
                        <button className="rvBtn" onClick={() => openEdit(review)}>
                          <EditOutlinedIcon /> Edit Review
                        </button>
                        <button className="rvBtn rvBtn--delete" onClick={() => handleDelete(review._id)}>
                          <DeleteOutlineRoundedIcon />
                        </button>
                      </div>
                    </div>

                    {/* Inline comments */}
                    {isCommOpen && <ReviewComments reviewId={review._id} />}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Empty state */}
        {!loading && reviews.length === 0 && (
          <div className="rvEmpty">
            <span className="rvEmpty__icon">✏️</span>
            <p className="rvEmpty__title">You haven&apos;t reviewed any tours yet.</p>
            <p className="rvEmpty__sub">After completing a trip, share your experience to help other travelers.</p>
          </div>
        )}
      </main>

      {/* ─── Edit Modal ─── */}
      {editTarget && (
        <div className="rvModal__overlay" onClick={() => setEditTarget(null)}>
          <div className="rvModal" onClick={(e) => e.stopPropagation()}>
            <div className="rvModal__header">
              <h2 className="rvModal__title">Edit Review</h2>
              <button className="rvModal__close" onClick={() => setEditTarget(null)}>
                <CloseRoundedIcon />
              </button>
            </div>

            <p className="rvModal__tour">{editTarget.tourData?.tourTitle ?? 'Tour'}</p>

            <label className="rvModal__label">Rating</label>
            <StarPicker value={editRating} onChange={setEditRating} />

            <label className="rvModal__label">Review</label>
            <textarea
              className="rvModal__textarea"
              rows={5}
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              placeholder="Share your experience…"
            />

            <div className="rvModal__actions">
              <button className="rvModal__cancel" onClick={() => setEditTarget(null)}>
                Cancel
              </button>
              <button
                className="rvModal__save"
                onClick={handleUpdate}
                disabled={updating || !editContent.trim()}
              >
                {updating ? 'Saving…' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
