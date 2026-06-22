import { Menu, MenuItem, Stack, Typography } from '@mui/material';
import React, { useState } from 'react';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import IconButton from '@mui/material/IconButton';
import ModeIcon from '@mui/icons-material/Mode';
import DeleteIcon from '@mui/icons-material/Delete';
import { Tour } from '../../types/tour/tour';
import { formatterStr } from '../../utils';
import Moment from 'react-moment';
import { useRouter } from 'next/router';
import { TourStatus } from '../../enums/tour.enum';

interface TourCardProps {
	tour?: Tour;
	deleteTourHandler?: any;
	memberPage?: boolean;
	updateTourHandler?: any;
}

export const TourCard = (props: TourCardProps) => {
	const { tour, deleteTourHandler, memberPage, updateTourHandler } = props;
	const device = useDeviceDetect();
	const router = useRouter();
	const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
	const open = Boolean(anchorEl);

	/** HANDLERS **/
	const pushEditTour = async (id: string) => {
		console.log('+pushEditTour: ', id);
		await router.push({
			pathname: '/mypage',
			query: { category: 'addTour', tourId: id },
		});
	};

	const pushTourDetail = async (id: string) => {
		if (memberPage)
			await router.push({
				pathname: '/tours/detail',
				query: { id: id },
			});
		else return;
	};

	const handleClick = (event: any) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	if (!tour) return null;

	if (device === 'mobile') {
		return <div>MOBILE TOUR CARD</div>;
	} else
		return (
			<Stack className="tour-card-box">
				<Stack className="image-box" onClick={() => pushTourDetail(tour?._id)}>
					<img src={`${process.env.REACT_APP_API_URL}/${tour.tourImages[0]}`} alt="" />
				</Stack>
				<Stack className="information-box" onClick={() => pushTourDetail(tour?._id)}>
					<Typography className="name">{tour.tourTitle}</Typography>
					<Typography className="address">{tour.tourDestination}</Typography>
					<Typography className="price">
						<strong>${formatterStr(tour?.tourPrice)}</strong>
					</Typography>
				</Stack>
				<Stack className="date-box">
					<Typography className="date">
						<Moment format="DD MMMM, YYYY">{tour.createdAt}</Moment>
					</Typography>
				</Stack>
				<Stack className="status-box">
					<Stack className="coloured-box" sx={{ background: '#E5F0FD' }} onClick={handleClick}>
						<Typography className="status" sx={{ color: '#3554d1' }}>
							{tour.tourStatus}
						</Typography>
					</Stack>
				</Stack>
				{!memberPage && tour.tourStatus !== 'PAUSED' && (
					<Menu
						anchorEl={anchorEl}
						open={open}
						onClose={handleClose}
						PaperProps={{
							elevation: 0,
							sx: {
								width: '70px',
								mt: 1,
								ml: '10px',
								overflow: 'visible',
								filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
							},
							style: {
								padding: 0,
								display: 'flex',
								justifyContent: 'center',
							},
						}}
					>
						{tour.tourStatus === 'ACTIVE' && (
							<>
								<MenuItem
									disableRipple
									onClick={() => {
										handleClose();
										updateTourHandler?.(TourStatus.PAUSED, tour?._id);
									}}
								>
									Paused
								</MenuItem>
							</>
						)}
					</Menu>
				)}

				<Stack className="views-box">
					<Typography className="views">{tour.tourViews.toLocaleString()}</Typography>
				</Stack>
				{!memberPage && tour.tourStatus === TourStatus.ACTIVE && (
					<Stack className="action-box">
						<IconButton className="icon-button" onClick={() => pushEditTour(tour._id)}>
							<ModeIcon className="buttons" />
						</IconButton>
						<IconButton className="icon-button" onClick={() => deleteTourHandler?.(tour._id)}>
							<DeleteIcon className="buttons" />
						</IconButton>
					</Stack>
				)}
			</Stack>
		);
};
