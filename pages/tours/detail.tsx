import React, { ChangeEvent, useEffect, useState } from 'react';
import { NextPage } from 'next';
import { useRouter } from 'next/router';
import { useMutation, useQuery, useReactiveVar } from '@apollo/client';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import withLayoutFull from '../../libs/components/layout/LayoutFull';
import TourDetailPage from '../../libs/components/tour/detail/TourDetailPage';
import { GET_COMMENTS, GET_TOURS, GET_TOUR } from '../../apollo/user/query';
import { CREATE_COMMENT, LIKE_TARGET_TOUR } from '../../apollo/user/mutation';
import { userVar } from '../../apollo/store';
import { Tour } from '../../libs/types/tour/tour';
import { Comment } from '../../libs/types/comment/comment';
import { CommentInput, CommentsInquiry } from '../../libs/types/comment/comment.input';
import { CommentGroup } from '../../libs/enums/comment.enum';
import { Direction, Message } from '../../libs/enums/common.enum';
import { T } from '../../libs/types/common';
import { sweetErrorHandling, sweetMixinErrorAlert, sweetTopSmallSuccessAlert } from '../../libs/sweetAlert';

export const getStaticProps = async ({ locale }: any) => ({
	props: {
		...(await serverSideTranslations(locale, ['common'])),
	},
});

interface TourDetailProps {
	initialComment: CommentsInquiry;
}

const TourDetail: NextPage<TourDetailProps> = ({ initialComment }) => {
	const router = useRouter();
	const user = useReactiveVar(userVar);
	const [tourId, setTourId] = useState<string>('');
	const [tour, setTour] = useState<Tour | null>(null);
	const [destinationTours, setDestinationTours] = useState<Tour[]>([]);
	const [commentInquiry, setCommentInquiry] = useState<CommentsInquiry>(initialComment);
	const [tourComments, setTourComments] = useState<Comment[]>([]);
	const [commentTotal, setCommentTotal] = useState<number>(0);
	const [insertCommentData, setInsertCommentData] = useState<CommentInput>({
		commentGroup: CommentGroup.TOUR,
		commentContent: '',
		commentRefId: '',
	});

	const [likeTargetTour] = useMutation(LIKE_TARGET_TOUR);
	const [createComment] = useMutation(CREATE_COMMENT);

	const {
		loading: getTourLoading,
		refetch: getTourRefetch,
	} = useQuery(GET_TOUR, {
		fetchPolicy: 'network-only',
		variables: { input: tourId },
		skip: !tourId,
		notifyOnNetworkStatusChange: true,
		onCompleted: (data: T) => {
			if (data?.getTour) setTour(data.getTour);
		},
	});

	const { refetch: getToursRefetch } = useQuery(GET_TOURS, {
		fetchPolicy: 'cache-and-network',
		variables: {
			input: {
				page: 1,
				limit: 5,
				sort: 'createdAt',
				direction: Direction.DESC,
				search: {
					destinationList: tour?.tourDestination ? [tour.tourDestination] : [],
				},
			},
		},
		skip: !tour?.tourDestination,
		notifyOnNetworkStatusChange: true,
		onCompleted: (data: T) => {
			if (data?.getTours?.list) setDestinationTours(data.getTours.list);
		},
	});

	const { refetch: getCommentsRefetch } = useQuery(GET_COMMENTS, {
		fetchPolicy: 'cache-and-network',
		variables: { input: commentInquiry },
		skip: !commentInquiry.search.commentRefId,
		notifyOnNetworkStatusChange: true,
		onCompleted: (data: T) => {
			if (data?.getComments?.list) setTourComments(data.getComments.list);
			setCommentTotal(data?.getComments?.metaCounter?.[0]?.total ?? 0);
		},
	});

	useEffect(() => {
		const nextTourId = router.query.id as string | undefined;
		if (!nextTourId) return;

		setTourId(nextTourId);
		setCommentInquiry((current) => ({
			...current,
			page: 1,
			search: { commentRefId: nextTourId },
		}));
		setInsertCommentData((current) => ({
			...current,
			commentRefId: nextTourId,
		}));
	}, [router.query.id]);

	const likeTourHandler = async () => {
		try {
			if (!tour?._id) return;
			if (!user?._id) throw new Error(Message.NOT_AUTHENTICATED);

			await likeTargetTour({ variables: { input: tour._id } });
			await getTourRefetch({ input: tour._id });
			if (tour.tourDestination) {
				await getToursRefetch({
					input: {
						page: 1,
						limit: 5,
						sort: 'createdAt',
						direction: Direction.DESC,
						search: { destinationList: [tour.tourDestination] },
					},
				});
			}
			await sweetTopSmallSuccessAlert('success', 800);
		} catch (error: any) {
			await sweetMixinErrorAlert(error.message);
		}
	};

	const commentPaginationChangeHandler = (_event: ChangeEvent<unknown>, value: number) => {
		setCommentInquiry((current) => ({ ...current, page: value }));
	};

	const createCommentHandler = async () => {
		try {
			if (!user?._id) throw new Error(Message.NOT_AUTHENTICATED);
			if (!insertCommentData.commentContent.trim()) return;

			await createComment({ variables: { input: insertCommentData } });
			setInsertCommentData((current) => ({ ...current, commentContent: '' }));
			await getCommentsRefetch({ input: commentInquiry });
			await sweetTopSmallSuccessAlert('Review submitted', 800);
		} catch (error: any) {
			await sweetErrorHandling(error);
		}
	};

	useEffect(() => {
		if (!commentInquiry.search.commentRefId) return;
		getCommentsRefetch({ input: commentInquiry });
	}, [commentInquiry, getCommentsRefetch]);

	return (
		<TourDetailPage
			tour={tour}
			loading={getTourLoading}
			destinationTours={destinationTours}
			comments={tourComments}
			commentTotal={commentTotal}
			commentInquiry={commentInquiry}
			commentValue={insertCommentData.commentContent}
			userId={user?._id}
			onLike={likeTourHandler}
			onCommentChange={(value) => setInsertCommentData((current) => ({ ...current, commentContent: value }))}
			onCommentSubmit={createCommentHandler}
			onCommentPageChange={commentPaginationChangeHandler}
		/>
	);
};

TourDetail.defaultProps = {
	initialComment: {
		page: 1,
		limit: 5,
		sort: 'createdAt',
		direction: Direction.DESC,
		search: {
			commentRefId: '',
		},
	},
};

export default withLayoutFull(TourDetail);
