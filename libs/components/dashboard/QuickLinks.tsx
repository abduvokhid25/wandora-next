// components/QuickLinks.tsx
import React from 'react';
import Link from 'next/link';
import { Bookings, Heart, Profile, Sparkles } from './DashboardIcons';
import { QuickLink } from '../../types/dashboard/dashboard';

const ICON_MAP: Record<QuickLink['icon'], React.ElementType> = {
  bookings: Bookings,
  saved: Heart,
  aiPlanner: Sparkles,
  profile: Profile,
};

interface QuickLinksProps {
  links: QuickLink[];
}

export default function QuickLinks({ links }: QuickLinksProps) {
  return (
    <div className="sectionCard">
      <h3 className="sectionCardTitle">Quick Links</h3>
      <div className="quickLinksGrid">
        {links.map((link) => {
          const Icon = ICON_MAP[link.icon];
          return (
            <Link key={link.id} href={link.href} className="quickLinkItem">
              <span className="quickLinkIconWrap">
                <Icon size={16} />
              </span>
              <span className="quickLinkLabel">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
