import React from 'react';
import Link from 'next/link';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import { Box } from '@mui/material';
import { BoardArticle } from '../../types/board-article/board-article';

interface CommunityCardProps {
	vertical: boolean;
	article: BoardArticle;
	index: number;
}

const CommunityCard = (props: CommunityCardProps) => {
	const { article } = props;
	const device = useDeviceDetect();
	const articleImage = article?.articleImage
		? `${process.env.REACT_APP_API_URL}/${article?.articleImage}`
		: '/img/event.svg';

	if (device === 'mobile') {
		return <div>COMMUNITY CARD (MOBILE)</div>;
	}

	const rawText = article?.articleContent?.replace(/<[^>]*>/g, '') ?? '';
	const excerpt = rawText.length > 90 ? rawText.slice(0, 90) + '…' : rawText;

	return (
		<Link href={`/community/detail?articleCategory=${article?.articleCategory}&id=${article?._id}`}>
			<Box component={'div'} className="community-article-card">
				<img src={articleImage} alt={article?.articleTitle} className="community-article-card__img" />
				<div className="community-article-card__body">
					<span className="community-article-card__tag">
						{article?.articleCategory?.replace(/_/g, ' ')}
					</span>
					<strong className="community-article-card__title">{article?.articleTitle}</strong>
					{excerpt && <p className="community-article-card__desc">{excerpt}</p>}
				</div>
			</Box>
		</Link>
	);
};

export default CommunityCard;
