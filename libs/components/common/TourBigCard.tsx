import React from 'react';
import { Stack, Box, Divider, Typography } from '@mui/material';
import IconButton from '@mui/material/IconButton';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { Tour } from '../../types/tour/tour';
import { REACT_APP_API_URL, topTourRank } from '../../config';
import { formatterStr } from '../../utils';
import { useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import { useRouter } from 'next/router';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';

interface TourBigCardProps {
	tour: Tour;
	likeTourHandler?: any;
}

const TourBigCard = (props: TourBigCardProps) => {
	const { tour, likeTourHandler } = props;
	const device = useDeviceDetect();
	const user = useReactiveVar(userVar);
	const router = useRouter();

	/** HANDLERS **/
	const goTourDetatilPage = (tourId: string) => {
		router.push(`/tours/detail?id=${tourId}`);
	};

	if (device === 'mobile') {
		return <div>APARTMEND BIG CARD</div>;
	} else {
		return (
			<Stack className="tour-big-card-box" onClick={() => goTourDetatilPage(tour?._id)}>
				<Box
					component={'div'}
					className={'card-img'}
					style={{ backgroundImage: `url(${REACT_APP_API_URL}/${tour?.tourImages?.[0]})` }}
				>
					{tour?.tourRank && tour?.tourRank >= topTourRank && (
						<div className={'status'}>
							<img src="/img/icons/electricity.svg" alt="" />
							<span>top</span>
						</div>
					)}

					<div className={'price'}>${formatterStr(tour?.tourPrice)}</div>
				</Box>
				<Box component={'div'} className={'info'}>
					<strong className={'title'}>{tour?.tourTitle}</strong>
					<p className={'desc'}>{tour?.tourDestination}</p>
					<div className={'options'}>
						<div>
							<img src="/img/icons/bed.svg" alt="" />
							<span>{tour?.tourMaxGuests} bed</span>
						</div>
						<div>
							<img src="/img/icons/room.svg" alt="" />
							<span>{tour?.tourDuration} rooms</span>
						</div>
						<div>
							<img src="/img/icons/expand.svg" alt="" />
							<span>{tour?.tourDuration} m2</span>
						</div>
					</div>
					<Divider sx={{ mt: '15px', mb: '17px' }} />
					<div className={'bott'}>
						<div>
							{tour?.tourRent ? <p>Rent</p> : <span>Rent</span>}
							{tour?.tourBarter ? <p>Barter</p> : <span>Barter</span>}
						</div>
						<div className="buttons-box">
							<IconButton color={'default'}>
								<RemoveRedEyeIcon />
							</IconButton>
							<Typography className="view-cnt">{tour?.tourViews}</Typography>
							<IconButton
								color={'default'}
								onClick={(e: any) => {
									e.stopPropagation();
									likeTourHandler(user, tour?._id);
								}}
							>
								{tour?.meLiked && tour?.meLiked[0]?.myFavorite ? (
									<FavoriteIcon style={{ color: 'red' }} />
								) : (
									<FavoriteIcon />
								)}
							</IconButton>
							<Typography className="view-cnt">{tour?.tourLikes}</Typography>
						</div>
					</div>
				</Box>
			</Stack>
		);
	}
};

export default TourBigCard;
