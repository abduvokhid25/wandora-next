import React from 'react';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import { Stack, Box, Typography } from '@mui/material';
import Link from 'next/link';
import { REACT_APP_API_URL } from '../../config';
import IconButton from '@mui/material/IconButton';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';

interface GuideCardProps {
	guide?: any;
	agent?: any;
	likeMemberHandler: any;
}

const GuideCard = (props: GuideCardProps) => {
	const { guide: guideProp, agent, likeMemberHandler } = props;
	const guide = guideProp ?? agent;
	const device = useDeviceDetect();
	const user = useReactiveVar(userVar);
	const imagePath: string = guide?.memberImage
		? `${REACT_APP_API_URL}/${guide?.memberImage}`
		: '/img/profile/defaultUser.svg';

	if (device === 'mobile') {
		return <div>GUIDE CARD</div>;
	} else {
		return (
			<Stack className="agent-general-card">
				<Link
					href={{
						pathname: '/guides/detail',
						query: { agentId: guide?._id },
					}}
				>
					<Box
						component={'div'}
						className={'agent-img'}
						style={{
							backgroundImage: `url(${imagePath})`,
							backgroundSize: 'cover',
							backgroundPosition: 'center',
							backgroundRepeat: 'no-repeat',
						}}
					>
						<div>{guide?.memberTours} tours</div>
					</Box>
				</Link>

				<Stack className={'agent-desc'}>
					<Box component={'div'} className={'agent-info'}>
						<Link
							href={{
								pathname: '/guides/detail',
								query: { agentId: guide?._id },
							}}
						>
							<strong>{guide?.memberFullName ?? guide?.memberNick}</strong>
						</Link>
						<span>Guide</span>
					</Box>
					<Box component={'div'} className={'buttons'}>
						<IconButton color={'default'}>
							<RemoveRedEyeIcon />
						</IconButton>
						<Typography className="view-cnt">{guide?.memberViews}</Typography>
						<IconButton color={'default'} onClick={() => likeMemberHandler(user, guide?._id)}>
							{guide?.meLiked && guide?.meLiked[0]?.myFavorite ? (
								<FavoriteIcon color={'primary'} />
							) : (
								<FavoriteBorderIcon />
							)}
						</IconButton>
						<Typography className="view-cnt">{guide?.memberLikes}</Typography>
					</Box>
				</Stack>
			</Stack>
		);
	}
};

export default GuideCard;
