import React, { useState } from 'react';
import { useRouter } from 'next/router';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper';
import TopAgentCard from './TopAgentCard';
import { Member } from '../../types/member/member';
import { AgentsInquiry } from '../../types/member/member.input';
import { GET_AGENTS } from '../../../apollo/user/query';
import { LIKE_TARGET_MEMBER } from '../../../apollo/user/mutation';
import { useQuery, useMutation, useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import { T } from '../../types/common';
import { sweetMixinErrorAlert, sweetTopSmallSuccessAlert } from '../../sweetAlert';
import { Messages } from '../../config';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import StarIcon from '@mui/icons-material/Star';
import HeadsetMicIcon from '@mui/icons-material/HeadsetMic';

interface TopAgentsProps {
	initialInput: AgentsInquiry;
}

const CARD_STEP = 319; // card width (295) + gap (24)

const features = [
	{ icon: <EmojiEventsIcon />, title: 'Verified Experts', desc: 'All agents are verified' },
	{ icon: <StarIcon />,        title: 'Top Rated',        desc: 'Loved by travelers'      },
	{ icon: <HeadsetMicIcon />,  title: '24/7 Support',     desc: 'Always here to help'     },
];

const TopAgents = ({ initialInput }: TopAgentsProps) => {
	const device = useDeviceDetect();
	const router = useRouter();
	const user = useReactiveVar(userVar);
	const [topAgents, setTopAgents] = useState<Member[]>([]);
	const [offset, setOffset] = useState(0);

	const [likeTargetMember] = useMutation(LIKE_TARGET_MEMBER);

	const { refetch: getAgentsRefetch } = useQuery(GET_AGENTS, {
		fetchPolicy: 'cache-and-network',
		variables: { input: initialInput },
		notifyOnNetworkStatusChange: true,
		onCompleted: (data: T) => {
			setTopAgents(data?.getAgents?.list ?? []);
			setOffset(0);
		},
	});

	const likeMemberHandler = async (id: string) => {
		try {
			if (!id) return;
			if (!user._id) throw new Error(Messages.error2);
			await likeTargetMember({ variables: { input: id } });
			await getAgentsRefetch({ input: initialInput });
			await sweetTopSmallSuccessAlert('success', 800);
		} catch (err: any) {
			sweetMixinErrorAlert(err.message).then();
		}
	};

	const maxOffset = Math.max(0, (topAgents.length - 4) * CARD_STEP);

	const goPrev = () => setOffset((p) => Math.max(0, p - CARD_STEP));
	const goNext = () => setOffset((p) => Math.min(maxOffset, p + CARD_STEP));

	if (device === 'mobile') {
		return (
			<div className="top-agents">
				<div className="container">
					<Swiper
						className="top-agents-swiper"
						slidesPerView="auto"
						centeredSlides
						spaceBetween={16}
						modules={[Autoplay]}
					>
						{topAgents.map((agent) => (
							<SwiperSlide className="top-agents-slide" key={agent?._id}>
								<TopAgentCard agent={agent} likeMemberHandler={likeMemberHandler} />
							</SwiperSlide>
						))}
					</Swiper>
				</div>
			</div>
		);
	}

	return (
		<div className="top-agents">
			<div className="container">
				{/* Header */}
				<div className="top-agents__header">
					<div className="top-agents__left">
						<span className="top-agents__eyebrow">
							<AutoAwesomeIcon />
							Experts You Can Trust
						</span>
						<h2 className="top-agents__title">Top Guides</h2>
						<p className="top-agents__desc">
							Our experienced travel guides are here to create
							<br />
							unforgettable journeys tailored just for you.
						</p>
					</div>

					<div className="top-agents__right">
						<div className="top-agents__features">
							{features.map((f) => (
								<div className="top-agents__feature" key={f.title}>
									<div className="top-agents__feature-icon">{f.icon}</div>
									<strong>{f.title}</strong>
									<span>{f.desc}</span>
								</div>
							))}
						</div>
						<button
							className="top-agents__cta"
							type="button"
							onClick={() => router.push('/guides')}
						>
							View All Guides
							<ArrowForwardIcon />
						</button>
					</div>
				</div>

				{/* Carousel */}
				<div className="top-agents__carousel">
					<button
						className="top-agents__arrow"
						type="button"
						aria-label="Previous"
						onClick={goPrev}
						disabled={offset === 0}
					>
						<ArrowBackIcon />
					</button>

					<div className="top-agents__track-wrap">
						<div
							className="top-agents__track"
							style={{ transform: `translateX(-${offset}px)` }}
						>
							{topAgents.map((agent) => (
								<TopAgentCard key={agent?._id} agent={agent} likeMemberHandler={likeMemberHandler} />
							))}
						</div>
					</div>

					<button
						className="top-agents__arrow"
						type="button"
						aria-label="Next"
						onClick={goNext}
						disabled={offset >= maxOffset}
					>
						<ArrowForwardIcon />
					</button>
				</div>
			</div>
		</div>
	);
};

TopAgents.defaultProps = {
	initialInput: {
		page: 1,
		limit: 10,
		sort: 'memberRank',
		direction: 'DESC',
		search: {},
	},
};

export default TopAgents;
