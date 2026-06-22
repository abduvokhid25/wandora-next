import React from 'react';
import { useRouter } from 'next/router';
import NorthEastIcon from '@mui/icons-material/NorthEast';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import StarIcon from '@mui/icons-material/Star';

interface Destination {
  _id: string;
  name: string;
  country: string;
  tours: number;
  image: string;
  rating?: number;
  price?: number;
  description?: string;
}

interface TopDestinationCardProps {
  destination: Destination;
  isHero?: boolean;
}

const TopDestinationCard = ({ destination, isHero = false }: TopDestinationCardProps) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/tours?destination=${destination.name}`);
  };

  return (
	    <div
	      className={`destination-card${isHero ? ' destination-card--hero' : ''}`}
	      style={{ backgroundImage: `url(${destination.image})` }}
	      onClick={handleClick}
	    >
	      <div className={'card-overlay'} />
	      <span className={'card-country-pill'}>{destination.country}</span>
	      <div className={'card-info'}>
	        <div className={'card-text'}>
	          <span className={'card-name'}>{destination.name}</span>
	          {isHero && destination.description && (
	            <span className={'card-description'}>{destination.description}</span>
	          )}
	          <span className={'card-stats'}>
	            <span><LocationOnIcon /> {destination.tours} Tours</span>
	            <span><StarIcon /> {destination.rating?.toFixed(1) || '4.8'}</span>
	            <span>From <b>${destination.price || 499}</b></span>
	          </span>
	        </div>
	        <div className={'card-arrow'}>
	          <NorthEastIcon />
	        </div>
	      </div>
	    </div>
  );
};

export default TopDestinationCard;
