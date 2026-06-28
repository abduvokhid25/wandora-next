// components/CountryCompactCard.tsx
import React from 'react';

import styles from '../../../scss/pc/explore/ExploreList.module.scss';
import { ChevronRight } from '@mui/icons-material';
import { DestinationCountry } from '../../types/explore/explore.types';

interface CountryCompactCardProps {
  country: DestinationCountry;
}

const ChevronRightIcon = ({ size = 13, className }: { size?: number; className?: string }) => (
  <ChevronRight className={className} sx={{ fontSize: size }} />
);

export default function CountryCompactCard({ country }: CountryCompactCardProps) {
  return (
    <a href="/tours" className={styles.countryCompactCard}>
      <div className={styles.countryCompactImageWrap}>
        <img src={country.imageUrl} alt={country.name} />
      </div>
      <div className={styles.countryCompactBody}>
        <div className={styles.countryCompactHeaderRow}>
          <span className={styles.countryCompactName}>{country.name}</span>
          <ChevronRightIcon size={13} className={styles.countryCompactArrow} />
        </div>
        <div className={styles.countryCompactMeta}>{country.tourCount} Tours</div>
        {country.priceFrom && (
          <div className={styles.countryCompactPrice}>From ${country.priceFrom}</div>
        )}
      </div>
    </a>
  );
}
