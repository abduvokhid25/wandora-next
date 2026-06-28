// components/EventCard.tsx
import React from 'react';
import styles from '../../../scss/pc/explore/ExploreList.module.scss';
import { UpcomingEvent } from '../../types/explore/explore.types';


interface EventCardProps {
  event: UpcomingEvent;
}

export default function EventCard({ event }: EventCardProps) {
  return (
    <a href={`/events/${event.id}`} className={styles.eventCard}>
      <div className={styles.eventDateBadge}>
        <span className={styles.eventDay}>{event.day}</span>
        <span className={styles.eventMonth}>{event.month}</span>
      </div>
      <div className={styles.eventBody}>
        <p className={styles.eventTitle}>{event.title}</p>
        <p className={styles.eventLocation}>{event.location}</p>
        <p className={styles.eventDateRange}>{event.dateRangeLabel}</p>
      </div>
    </a>
  );
}
