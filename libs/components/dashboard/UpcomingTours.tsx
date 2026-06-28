// components/UpcomingTourBanner.tsx
import React from 'react';
import { ArrowRight, Calendar, MapPin, Users } from './DashboardIcons';
import { UpcomingTour } from '../../types/dashboard/dashboard';

interface UpcomingTourBannerProps {
  tour: UpcomingTour | null;
  onViewBooking: (bookingId: string) => void;
  onBrowseTours: () => void;
}

export default function UpcomingTourBanner({
  tour,
  onViewBooking,
  onBrowseTours,
}: UpcomingTourBannerProps) {
  if (!tour) {
    return (
      <div className="noUpcomingCard">
        <div className="noUpcomingIconWrap">
          <Calendar size={22} />
        </div>
        <p className="noUpcomingTitle">No upcoming trips yet</p>
        <p className="noUpcomingSubtitle">
          Browse our tours and book your next adventure.
        </p>
        <button className="noUpcomingCta" onClick={onBrowseTours}>
          Browse Tours
        </button>
      </div>
    );
  }

  const countdownLabel =
    tour.daysUntilStart === 0
      ? 'Starts today!'
      : tour.daysUntilStart === 1
        ? '1 day to go'
        : `${tour.daysUntilStart} days to go`;

  return (
    <div
      className="upcomingBanner"
      style={{ backgroundImage: `url(${tour.imageUrl})` }}
    >
      <div className="upcomingBannerOverlay" />

      <div className="upcomingBannerContent">
        <div>
          <span className="upcomingBannerBadge">
            <Calendar size={13} />
            {countdownLabel}
          </span>
          <h3 className="upcomingBannerTitle">{tour.title}</h3>
          <div className="upcomingBannerMetaRow">
            <span className="upcomingBannerMetaItem">
              <MapPin size={13} />
              {tour.location}
            </span>
            <span className="upcomingBannerMetaItem">
              <Users size={13} />
              {tour.guestCount} {tour.guestCount === 1 ? 'guest' : 'guests'}
            </span>
          </div>
        </div>

        <button
          className="upcomingBannerCta"
          onClick={() => onViewBooking(tour.bookingId)}
        >
          View Booking
          <ArrowRight size={15} style={{ marginLeft: 6 }} />
        </button>
      </div>
    </div>
  );
}
