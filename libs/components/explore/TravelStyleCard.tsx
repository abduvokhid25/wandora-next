// components/TravelStyleCard.tsx
import React from 'react';
import styles from '../../../scss/pc/explore/ExploreList.module.scss';
import { TravelStyle } from '../../types/explore/explore.types';
import { Direction } from '../../enums/common.enum';

interface TravelStyleCardProps {
  style: TravelStyle;
}

export default function TravelStyleCard({ style }: TravelStyleCardProps) {
  const input = {
    page: 1,
    limit: 9,
    sort: 'createdAt',
    direction: Direction.DESC,
    search: {
      typeList: [style.slug],
    },
  };

  return (
    <a href={`/tours?input=${JSON.stringify(input)}`} className={styles.styleCard}>
      <img src={style.imageUrl} alt={style.name} />
      <div className={styles.styleOverlay} />
      <div className={styles.styleContent}>
        <div className={styles.styleName}>{style.name}</div>
        <div className={styles.styleTourCount}>{style.tourCount} Tours</div>
      </div>
    </a>
  );
}
