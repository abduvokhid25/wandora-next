import { gql } from '@apollo/client';

/**************************
 *         MEMBER         *
 *************************/

export const UPDATE_MEMBER_BY_ADMIN = gql`
	mutation UpdateMemberByAdmin($input: MemberUpdate!) {
		updateMemberByAdmin(input: $input) {
			_id
			memberType
			memberStatus
			memberAuthType
			memberPhone
			memberNick
			memberFullName
			memberImage
			memberAddress
			memberDesc
			memberTours
			memberRank
			memberArticles
			memberPoints
			memberLikes
			memberViews
			memberWarnings
			memberBlocks
			deletedAt
			createdAt
			updatedAt
			accessToken
		}
	}
`;

/**************************
 *          TOUR          *
 *************************/

const ADMIN_TOUR_FIELDS = `
	_id
	memberId: guidedId
	tourType
	tourStatus
	tourDestination
	tourTitle
	tourPrice
	tourDuration
	tourMaxGuests
	tourViews
	tourLikes
	tourComments
	tourRank
	tourImages
	tourDesc
	tourIncludes
	guidedId
	deletedAt
	createdAt
	updatedAt
`;

export const UPDATE_TOUR_BY_ADMIN = gql`
	mutation UpdateTourByAdmin($input: TourUpdate!) {
		updateTourByAdmin(input: $input) {
			${ADMIN_TOUR_FIELDS}
		}
	}
`;

export const REMOVE_TOUR_BY_ADMIN = gql`
	mutation RemoveTourByAdmin($input: String!) {
		removeTourByAdmin(tourId: $input) {
			${ADMIN_TOUR_FIELDS}
		}
	}
`;


/**************************
 *      BOARD-ARTICLE     *
 *************************/

export const UPDATE_BOARD_ARTICLE_BY_ADMIN = gql`
	mutation UpdateBoardArticleByAdmin($input: BoardArticleUpdate!) {
		updateBoardArticleByAdmin(input: $input) {
			_id
			articleCategory
			articleStatus
			articleTitle
			articleContent
			articleImage
			articleViews
			articleLikes
			memberId
			createdAt
			updatedAt
		}
	}
`;

export const REMOVE_BOARD_ARTICLE_BY_ADMIN = gql`
	mutation RemoveBoardArticleByAdmin($input: String!) {
		removeBoardArticleByAdmin(articleId: $input) {
			_id
			articleCategory
			articleStatus
			articleTitle
			articleContent
			articleImage
			articleViews
			articleLikes
			memberId
			createdAt
			updatedAt
		}
	}
`;

/**************************
 *         COMMENT        *
 *************************/

export const REMOVE_COMMENT_BY_ADMIN = gql`
	mutation RemoveCommentByAdmin($input: String!) {
		removeCommentByAdmin(commentId: $input) {
			_id
			commentStatus
			commentGroup
			commentContent
			commentRefId
			memberId
			createdAt
			updatedAt
		}
	}
`;
