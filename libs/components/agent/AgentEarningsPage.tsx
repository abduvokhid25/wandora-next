'use client';

import React, { useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { useQuery, useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import decodeJWT from 'jwt-decode';
import { getJwtToken, updateUserInfo } from '../../auth';
import { MemberType } from '../../enums/member.enum';
import { CustomJwtPayload } from '../../types/customJwtPayload';
import { REACT_APP_API_URL } from '../../config';
import AgentSidebar from './AgentSidebar';
import { GET_AGENT_EARNINGS } from '../../../apollo/agent/query';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';

const formatCurrency = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

const CHART_COLORS = ['#c9922a', '#111a3d', '#10b981', '#6366f1', '#f59e0b', '#ef4444'];

function MiniBarChart({ data }: { data: { date: string; amount: number }[] }) {
  if (!data?.length) return <div className="apChart__empty">No earnings data yet.</div>;

  const maxVal = Math.max(...data.map(d => d.amount), 1);
  const last14 = data.slice(-14);

  return (
    <div className="apBarChart">
      {last14.map((d, i) => (
        <div key={i} className="apBarChart__col">
          <div
            className="apBarChart__bar"
            style={{ height: `${Math.max((d.amount / maxVal) * 100, 2)}%` }}
            title={`${d.date}: ${formatCurrency(d.amount)}`}
          />
          <span className="apBarChart__label">
            {new Date(d.date).getDate()}
          </span>
        </div>
      ))}
    </div>
  );
}

function DonutChart({ slices }: { slices: { label: string; value: number; color: string }[] }) {
  const total = slices.reduce((s, sl) => s + sl.value, 0);
  if (!total) return <div className="apChart__empty">No data yet.</div>;

  let cumAngle = 0;
  const R = 80;
  const cx = 100;
  const cy = 100;
  const innerR = 50;

  const paths = slices.map((sl, i) => {
    const ratio = sl.value / total;
    const angle = ratio * 2 * Math.PI;
    const startAngle = cumAngle - Math.PI / 2;
    const endAngle = startAngle + angle;
    cumAngle += angle;

    const x1 = cx + R * Math.cos(startAngle);
    const y1 = cy + R * Math.sin(startAngle);
    const x2 = cx + R * Math.cos(endAngle);
    const y2 = cy + R * Math.sin(endAngle);
    const xi1 = cx + innerR * Math.cos(endAngle);
    const yi1 = cy + innerR * Math.sin(endAngle);
    const xi2 = cx + innerR * Math.cos(startAngle);
    const yi2 = cy + innerR * Math.sin(startAngle);
    const largeArc = angle > Math.PI ? 1 : 0;

    return (
      <path
        key={i}
        d={`M${x1},${y1} A${R},${R} 0 ${largeArc},1 ${x2},${y2} L${xi1},${yi1} A${innerR},${innerR} 0 ${largeArc},0 ${xi2},${yi2} Z`}
        fill={sl.color}
        opacity={0.9}
      />
    );
  });

  return (
    <svg viewBox="0 0 200 200" className="apDonut">
      {paths}
      <text x={cx} y={cy - 6} textAnchor="middle" fontSize="11" fill="#6b7280">Total</text>
      <text x={cx} y={cy + 10} textAnchor="middle" fontSize="14" fontWeight="700" fill="#111a3d">
        {formatCurrency(total)}
      </text>
    </svg>
  );
}

export default function AgentEarningsPage() {
  const router = useRouter();
  const user = useReactiveVar(userVar);

  useEffect(() => {
    const jwt = getJwtToken();
    if (!jwt) { void router.replace('/login'); return; }
    const claims = decodeJWT<CustomJwtPayload>(jwt);
    if (claims.memberType !== MemberType.GUIDE) { void router.replace('/'); return; }
    updateUserInfo(jwt);
  }, [router]);

  const { data, loading, error } = useQuery(GET_AGENT_EARNINGS, { fetchPolicy: 'network-only' });
  const earnings = data?.getAgentEarnings;

  const agentUser = user
    ? { fullName: user.memberFullName || user.memberNick || 'Agent', nick: user.memberNick || '', avatarUrl: user.memberImage ? `${REACT_APP_API_URL}/${user.memberImage}` : undefined, memberType: user.memberType }
    : undefined;

  const byTourSlices = (earnings?.byTour ?? []).map((t: any, i: number) => ({
    label: t.tourTitle,
    value: t.agentAmount,
    color: CHART_COLORS[i % CHART_COLORS.length],
  }));

  const totalByTour = byTourSlices.reduce((s: number, sl: any) => s + sl.value, 0);

  return (
    <div className="apShell">
      <AgentSidebar activeId="earnings" user={agentUser} />

      <main className="apMain">
        <div className="apHeader">
          <div>
            <h1 className="apTitle">Earnings</h1>
            <p className="apSubtitle">Track your earnings, commissions and payouts.</p>
          </div>
        </div>

        {loading ? (
          <div className="apLoading"><span className="apSpin" /></div>
        ) : error ? (
          <div className="apError">Failed to load earnings data. Please try again.</div>
        ) : (
          <>
            {/* Summary cards */}
            <div className="apStatGrid">
              <div className="apStatCard">
                <div className="apStatCard__icon"><span>💰</span></div>
                <div className="apStatCard__body">
                  <p className="apStatCard__label">Total Earnings</p>
                  <div className="apStatCard__row">
                    <span className="apStatCard__value">{formatCurrency(earnings?.totalEarnings ?? 0)}</span>
                    <span className="apStatCard__trend"><TrendingUpRoundedIcon sx={{ fontSize: 14 }} /> +15%</span>
                  </div>
                  <p className="apStatCard__sub">vs last 7 days</p>
                </div>
              </div>
              <div className="apStatCard">
                <div className="apStatCard__icon"><span>🏆</span></div>
                <div className="apStatCard__body">
                  <p className="apStatCard__label">Commission Earned</p>
                  <div className="apStatCard__row">
                    <span className="apStatCard__value">{formatCurrency(earnings?.agentEarnings ?? 0)}</span>
                    <span className="apStatCard__trend"><TrendingUpRoundedIcon sx={{ fontSize: 14 }} /> +12%</span>
                  </div>
                  <p className="apStatCard__sub">vs last 7 days (70% share)</p>
                </div>
              </div>
              <div className="apStatCard">
                <div className="apStatCard__icon"><span>⏳</span></div>
                <div className="apStatCard__body">
                  <p className="apStatCard__label">Pending Payout</p>
                  <div className="apStatCard__row">
                    <span className="apStatCard__value">{formatCurrency(earnings?.pendingPayout ?? 0)}</span>
                  </div>
                  <p className="apStatCard__sub">Will be released soon</p>
                </div>
              </div>
            </div>

            <div className="apGrid2">
              {/* Earnings chart */}
              <div className="apCard">
                <div className="apCard__header">
                  <h2 className="apCard__title">Earnings Overview</h2>
                </div>
                <div className="apChart">
                  <MiniBarChart data={earnings?.byDay ?? []} />
                </div>
              </div>

              {/* Breakdown */}
              <div className="apCard">
                <div className="apCard__header">
                  <h2 className="apCard__title">Earnings Breakdown</h2>
                </div>
                <div className="apBreakdown">
                  <DonutChart slices={byTourSlices} />
                  <div className="apBreakdown__legend">
                    {(earnings?.byTour ?? []).map((t: any, i: number) => (
                      <div key={t.tourId?.toString() ?? i} className="apBreakdown__item">
                        <span className="apBreakdown__dot" style={{ background: CHART_COLORS[i % CHART_COLORS.length] }} />
                        <div className="apBreakdown__body">
                          <span className="apBreakdown__name">{t.tourTitle}</span>
                          <span className="apBreakdown__amount">{formatCurrency(t.agentAmount)}</span>
                        </div>
                        <span className="apBreakdown__pct">
                          {totalByTour ? Math.round(t.agentAmount / totalByTour * 100) : 0}%
                        </span>
                      </div>
                    ))}
                    {!(earnings?.byTour?.length) && (
                      <p className="apEmpty">No tour earnings data yet.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* By tour table */}
            <div className="apCard apCard--table">
              <div className="apCard__header">
                <h2 className="apCard__title">Earnings by Tour</h2>
              </div>
              <table className="apTable">
                <thead>
                  <tr>
                    <th>Tour</th>
                    <th>Bookings</th>
                    <th>Total Revenue</th>
                    <th>Your Earnings (70%)</th>
                  </tr>
                </thead>
                <tbody>
                  {(earnings?.byTour ?? []).map((t: any, i: number) => (
                    <tr key={t.tourId?.toString() ?? i}>
                      <td><strong>{t.tourTitle}</strong></td>
                      <td>{t.bookingCount}</td>
                      <td>{formatCurrency(t.totalAmount)}</td>
                      <td><strong>{formatCurrency(t.agentAmount)}</strong></td>
                    </tr>
                  ))}
                  {!(earnings?.byTour?.length) && (
                    <tr>
                      <td colSpan={4} className="apTable__empty">No earnings data yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
