// components/StatCard.tsx
import React from 'react';
import { Bookings, Clock, Heart, Wallet } from './DashboardIcons';
import { DashboardStat } from '../../types/dashboard/dashboard';

const ICON_MAP: Record<DashboardStat['icon'], React.ElementType> = {
  bookings: Bookings,
  spent: Wallet,
  saved: Heart,
  upcoming: Clock,
};

interface StatCardProps {
  stat: DashboardStat;
}

export default function StatCard({ stat }: StatCardProps) {
  const Icon = ICON_MAP[stat.icon];

  return (
    <div className="statCard">
      <span className="statIconWrap">
        <Icon size={18} />
      </span>
      <div>
        <div className="statValue">{stat.value}</div>
        <div className="statLabel">{stat.label}</div>
      </div>
    </div>
  );
}
