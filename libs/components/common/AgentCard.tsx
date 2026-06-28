import React from 'react';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import Link from 'next/link';
import { REACT_APP_API_URL } from '../../config';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import { useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';

interface AgentCardProps {
	guide?: any;
	agent?: any;
	likeMemberHandler: any;
}

const AgentCard = (props: AgentCardProps) => {
	const { guide: guideProp, agent, likeMemberHandler } = props;
	const guide = guideProp ?? agent;
	const device = useDeviceDetect();
	const user = useReactiveVar(userVar);
	const imagePath: string = guide?.memberImage
		? `${REACT_APP_API_URL}/${guide?.memberImage}`
		: '/img/profile/defaultUser.svg';

	const isLiked = guide?.meLiked && guide?.meLiked[0]?.myFavorite;

	if (device === 'mobile') {
		return <div>GUIDE CARD</div>;
	}

	return (
		<div className="guide-card">
			<Link
				href={{
					pathname: '/guides/detail',
					query: { agentId: guide?._id },
				}}
			>
				<div className="guide-card__img" style={{ backgroundImage: `url(${imagePath})` }}>
					<span className="guide-card__badge">{guide?.memberTours ?? 0} tours</span>
				</div>
			</Link>

			<button
				className={`guide-card__like${isLiked ? ' liked' : ''}`}
				onClick={() => likeMemberHandler(user, guide?._id)}
			>
				{isLiked ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
			</button>

			<div className="guide-card__body">
				<div className="guide-card__name-row">
					<Link
						href={{
							pathname: '/guides/detail',
							query: { agentId: guide?._id },
						}}
					>
						<span className="guide-card__name">{guide?.memberFullName ?? guide?.memberNick}</span>
					</Link>
					<span className="guide-card__label">Guide</span>
				</div>
				<div className="guide-card__meta">
					<span className="guide-card__meta-item">
						<RemoveRedEyeIcon sx={{ fontSize: 14 }} />
						{(guide?.memberViews ?? 0) >= 1000
							? `${((guide?.memberViews ?? 0) / 1000).toFixed(1)}K`
							: guide?.memberViews ?? 0}{' '}
						views
					</span>
					<span className="guide-card__meta-item liked-count">
						<FavoriteIcon sx={{ fontSize: 14 }} />
						{guide?.memberLikes ?? 0}
					</span>
				</div>
			</div>
		</div>
	);
};

export default AgentCard;
