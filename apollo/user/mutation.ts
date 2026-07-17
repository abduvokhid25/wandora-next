import { gql } from '@apollo/client';

/**************************
 *         MEMBER         *
 *************************/

export const SIGN_UP = gql`
	mutation Signup($input: MemberInput!) {
		signup(input: $input) {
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
			memberWarnings
			memberBlocks
			memberTours
			memberRank
			memberArticles
			memberPoints
			memberLikes
			memberViews
			deletedAt
			createdAt
			updatedAt
			accessToken
		}
	}
`;

export const LOGIN = gql`
	mutation Login($input: LoginInput!) {
		login(input: $input) {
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
			memberWarnings
			memberBlocks
			memberTours
			memberRank
			memberArticles
			memberPoints
			memberLikes
			memberViews
			deletedAt
			createdAt
			updatedAt
			accessToken
		}
	}
`;

export const UPDATE_MEMBER = gql`
	mutation UpdateMember($input: MemberUpdate!) {
		updateMember(input: $input) {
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

export const LIKE_TARGET_MEMBER = gql`
	mutation LikeTargetMember($input: String!) {
		likeTargetMember(memberId: $input) {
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
			memberWarnings
			memberBlocks
			memberTours
			memberRank
			memberPoints
			memberLikes
			memberViews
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

const TOUR_MUTATION_FIELDS = `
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

export const CREATE_TOUR = gql`
	mutation CreateTour($input: TourInput!) {
		createTour(input: $input) {
			${TOUR_MUTATION_FIELDS}
		}
	}
`;

export const UPDATE_TOUR = gql`
	mutation UpdateTour($input: TourUpdate!) {
		updateTour(input: $input) {
			${TOUR_MUTATION_FIELDS}
		}
	}
`;

export const LIKE_TARGET_TOUR = gql`
	mutation LikeTargetTour($input: String!) {
		likeTargetTour(tourId: $input) {
			${TOUR_MUTATION_FIELDS}
			meLiked {
				memberId
				likeRefId
				myFavorite
			}
		}
	}
`;

export const CREATE_BOOKING = gql`
	mutation CreateBooking($input: CreateBookingInput!) {
		createBooking(input: $input) {
			_id
			tourId
			memberId
			travelDate
			guestCount
			totalAmount
			bookingStatus
			paymentStatus
			createdAt
			updatedAt
		}
	}
`;


/**************************
 *      BOARD-ARTICLE     *
 *************************/

export const CREATE_BOARD_ARTICLE = gql`
	mutation CreateBoardArticle($input: BoardArticleInput!) {
		createBoardArticle(input: $input) {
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

export const UPDATE_BOARD_ARTICLE = gql`
	mutation UpdateBoardArticle($input: BoardArticleUpdate!) {
		updateBoardArticle(input: $input) {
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

export const LIKE_TARGET_BOARD_ARTICLE = gql`
	mutation LikeTargetBoardArticle($input: String!) {
		likeTargetBoardArticle(articleId: $input) {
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

export const CREATE_COMMENT = gql`
	mutation CreateComment($input: CommentInput!) {
		createComment(input: $input) {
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

export const UPDATE_COMMENT = gql`
	mutation UpdateComment($input: CommentUpdate!) {
		updateComment(input: $input) {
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

/**************************
 *         FOLLOW        *
 *************************/

export const SUBSCRIBE = gql`
	mutation Subscribe($input: String!) {
		subscribe(input: $input) {
			_id
			followingId
			followerId
			createdAt
			updatedAt
		}
	}
`;

export const UNSUBSCRIBE = gql`
	mutation Unsubscribe($input: String!) {
		unsubscribe(input: $input) {
			_id
			followingId
			followerId
			createdAt
			updatedAt
		}
	}
`;
/**************************
 *         REVIEW         *
 *************************/

export const CREATE_REVIEW = gql`
	mutation CreateReview($input: ReviewInput!) {
		createReview(input: $input) {
			_id
			reviewStatus
			reviewGroup
			reviewContent
			reviewRating
			memberId
			tourId
			createdAt
		}
	}
`;

// apollo/user/mutation.ts ga qo'sh
export const CREATE_ITINERARY = gql`
  mutation CreateItinerary($input: ItineraryInput!) {
    createItinerary(input: $input) {
      _id
      destination
      days
      budget
      people
      interests
      generatedPlan
      itineraryStatus
      createdAt
    }
  }
`;

/**************************
 *     NOTIFICATIONS      *
 *************************/

export const MARK_NOTIFICATION_READ = gql`
  mutation MarkNotificationRead($input: MarkNotificationInput!) {
    markNotificationRead(input: $input) {
      _id
      notificationStatus
    }
  }
`;

export const MARK_ALL_NOTIFICATIONS_READ = gql`
  mutation MarkAllNotificationsRead {
    markAllNotificationsRead
  }
`;

/**************************
 *        REVIEW          *
 *************************/

export const UPDATE_REVIEW = gql`
  mutation UpdateReview($input: ReviewUpdateInput!) {
    updateReview(input: $input) {
      _id
      reviewContent
      reviewRating
      reviewStatus
      updatedAt
    }
  }
`;

export const LIKE_TARGET_REVIEW = gql`
  mutation LikeTargetReview($reviewId: String!) {
    likeTargetReview(reviewId: $reviewId) {
      _id
      reviewLikes
    }
  }
`;

export const DELETE_REVIEW = gql`
  mutation DeleteReview($reviewId: String!) {
    deleteReview(reviewId: $reviewId) {
      _id
    }
  }
`;

export const DELETE_NOTIFICATION = gql`
  mutation DeleteNotification($input: MarkNotificationInput!) {
    deleteNotification(input: $input) {
      _id
    }
  }
`;


export const SEND_MESSAGE = gql`
  mutation SendMessage($input: ChatbotInput!) {
    sendMessage(input: $input) {
      message
      role
    }
  }
`;

/**************************
 *        PAYMENT         *
 *************************/

export const CREATE_PAYMENT_INTENT = gql`
  mutation CreatePaymentIntent($input: CreatePaymentInput!) {
    createPaymentIntent(input: $input) {
      clientSecret
      paymentIntentId
      amount
      currency
    }
  }
`;

export const CONFIRM_PAYMENT = gql`
  mutation ConfirmPayment($paymentIntentId: String!) {
    confirmPayment(paymentIntentId: $paymentIntentId) {
      status
    }
  }
`;
