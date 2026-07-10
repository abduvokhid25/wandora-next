import React from 'react';
import { useRouter } from 'next/router';
import { Member } from '../../types/member/member';
import { MemberType } from '../../enums/member.enum';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import StarIcon from '@mui/icons-material/Star';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import VerifiedIcon from '@mui/icons-material/Verified';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';

interface TopAgentProps {
	agent: Member;
	likeMemberHandler: (id: string) => void;
}

const TopAgentCard = ({ agent, likeMemberHandler }: TopAgentProps) => {
	const router = useRouter();
	const agentImage = agent?.memberImage
		? `${process.env.REACT_APP_API_URL}/${agent.memberImage}`
		: '/img/profile/defaultUser.svg';

	const rating = agent?.memberRating && agent.memberRating > 0 ? agent.memberRating.toFixed(1) : null;
	const isGuide = agent?.memberType === MemberType.GUIDE;
	const isLiked = agent?.meLiked && agent.meLiked[0]?.myFavorite;

	const handleNavigate = () => router.push(`/guides/detail?agentId=${agent?._id}`);

	return (
		<div className="agent-card" onClick={handleNavigate}>
			{/* Image */}
			<div
				className="agent-card__img"
				style={{ backgroundImage: `url(${agentImage})` }}
			>
				{rating && (
					<div className="agent-card__rating">
						<StarIcon />
						<span>{rating}</span>
					</div>
				)}
				<button
					className={`agent-card__like${isLiked ? ' liked' : ''}`}
					type="button"
					aria-label="Save agent"
					onClick={(e) => {
						e.stopPropagation();
						likeMemberHandler(agent?._id as string);
					}}
				>
					{isLiked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
				</button>
				{isGuide && (
					<div className="agent-card__specialty">
						<BadgeOutlinedIcon />
						<span>Travel Guide</span>
					</div>
				)}
			</div>

			{/* Body */}
			<div className="agent-card__body">
				<div className="agent-card__name-row">
					<h3 className="agent-card__name">{agent?.memberNick}</h3>
					{isGuide && <VerifiedIcon className="agent-card__verified" />}
				</div>
				{agent?.memberDesc && (
					<p className="agent-card__desc">{agent.memberDesc}</p>
				)}
				<div className="agent-card__stats">
					<div className="agent-card__stat">
						<WorkOutlineIcon />
						<strong>{agent?.memberTours ?? 0}</strong>
						<small>Tours</small>
					</div>
					<div className="agent-card__stat">
						<PeopleOutlineIcon />
						<strong>{agent?.memberFollowers ?? 0}</strong>
						<small>Followers</small>
					</div>
					<div className="agent-card__stat">
						<VisibilityOutlinedIcon />
						<strong>{agent?.memberViews ?? 0}</strong>
						<small>Views</small>
					</div>
				</div>
			</div>

			{/* Footer */}
			<div className="agent-card__footer">
				<button
					className="agent-card__btn"
					type="button"
					onClick={(e) => {
						e.stopPropagation();
						handleNavigate();
					}}
				>
					View Profile
					<ArrowForwardIcon />
				</button>
			</div>
		</div>
	);
};

export default TopAgentCard;
