import { gql } from '@apollo/client';

/**************************
 *         MEMBER         *
 *************************/

export const GET_AGENTS = gql`
	query GetAgents($input: AgentsInquiry!) {
		getAgents(input: $input) {
			list {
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
				memberRating
				memberPoints
				memberLikes
				memberFollowers
				memberViews
				deletedAt
				createdAt
				updatedAt
				accessToken
				meLiked {
					memberId
					likeRefId
					myFavorite
				}
			}
			metaCounter {
				total
			}
		}
	}
`;

export const GET_MEMBER = gql(`
query GetMember($input: String!) {
    getMember(memberId: $input) {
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
        memberArticles
        memberPoints
        memberLikes
        memberViews
        memberFollowings
				memberFollowers
        memberRank
        memberWarnings
        memberBlocks
        deletedAt
        createdAt
        updatedAt
        accessToken
        meFollowed {
					followingId
					followerId
					myFollowing
				}
    }
}
`);

/**************************
 *          TOUR          *
 *************************/

const TOUR_FIELDS = `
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
	tourRating
	tourImages
	tourDesc
	tourIncludes
	guidedId
	deletedAt
	createdAt
	updatedAt
	memberData {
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
	}
	meLiked {
		memberId
		likeRefId
		myFavorite
	}
`;

export const GET_TOUR = gql`
	query GetTour($input: String!) {
		getTour(tourId: $input) {
			${TOUR_FIELDS}
		}
	}
`;

export const GET_TOURS = gql`
	query GetTours($input: ToursInquiry!) {
		getTours(input: $input) {
			list {
				${TOUR_FIELDS}
			}
			metaCounter {
				total
			}
		}
	}
`;

export const GET_AGENT_TOURS = gql`
	query GetAgentTours($input: AgentToursInquiry!) {
		getAgentTours(input: $input) {
			list {
				${TOUR_FIELDS}
			}
			metaCounter {
				total
			}
		}
	}
`;

export const GET_FAVORITE_TOURS = gql`
	query GetFavoriteTours($input: OrdinaryInquiry!) {
		getFavorites: getFavoriteTours(input: $input) {
			list {
				${TOUR_FIELDS}
			}
			metaCounter {
				total
			}
		}
	}
`;

export const GET_VISITED_TOURS = gql`
	query GetVisitedTours($input: OrdinaryInquiry!) {
		getVisited: getVisitedTours(input: $input) {
			list {
				${TOUR_FIELDS}
			}
			metaCounter {
				total
			}
		}
	}
`;

export const GET_FAVORITES = GET_FAVORITE_TOURS;
export const GET_VISITED = GET_VISITED_TOURS;

/**************************
 *         BOOKING        *
 *************************/

const BOOKING_FIELDS = `
	_id
	bookingId
	tourId
	memberId
	travelDate
	guestCount
	totalAmount
	bookingStatus
	paymentStatus
	createdAt
	updatedAt
	tourData {
		tourTitle
		tourImages
		tourDestination
		tourDuration
	}
`;

export const GET_MY_BOOKINGS = gql`
	query GetMyBookings($input: BookingInquiry) {
		getMyBookings(input: $input) {
			${BOOKING_FIELDS}
		}
	}
`;

export const GET_BOOKING = gql`
	query GetBooking($bookingId: String!) {
		getBooking(bookingId: $bookingId) {
			${BOOKING_FIELDS}
		}
	}
`;

/**************************
 *         REVIEW         *
 *************************/

export const GET_REVIEWS = gql`
	query GetReviews($input: ReviewsInquiry!) {
		getReviews(input: $input) {
			list {
				_id
				reviewStatus
				reviewGroup
				reviewContent
				reviewRating
				reviewImages
				memberId
				tourId
				createdAt
				updatedAt
				memberData {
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
					memberFollowers
					memberFollowings
					memberViews
					memberComments
					createdAt
					updatedAt
				}
			}
			metaCounter
		}
	}
`;

/**************************
 *      BOARD-ARTICLE     *
 *************************/

export const GET_BOARD_ARTICLE = gql`
	query GetBoardArticle($input: String!) {
		getBoardArticle(articleId: $input) {
			_id
			articleCategory
			articleStatus
			articleTitle
			articleContent
			articleImage
			articleViews
			articleLikes
			articleComments
			memberId
			createdAt
			updatedAt
			memberData {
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
			}
			meLiked {
				memberId
				likeRefId
				myFavorite
			}
		}
	}
`;

export const GET_BOARD_ARTICLES = gql`
	query GetBoardArticles($input: BoardArticlesInquiry!) {
		getBoardArticles(input: $input) {
			list {
				_id
				articleCategory
				articleStatus
				articleTitle
				articleContent
				articleImage
				articleViews
				articleLikes
				articleComments
				memberId
				createdAt
				updatedAt
				meLiked {
					memberId
					likeRefId
					myFavorite
				}
				memberData {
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
				}
			}
			metaCounter {
				total
			}
		}
	}
`;

/**************************
 *         COMMENT        *
 *************************/

export const GET_COMMENTS = gql`
	query GetComments($input: CommentsInquiry!) {
		getComments(input: $input) {
			list {
				_id
				commentStatus
				commentGroup
				commentContent
				commentRefId
				memberId
				createdAt
				updatedAt
				memberData {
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
			metaCounter {
				total
			}
		}
	}
`;

/**************************
 *         FOLLOW        *
 *************************/
export const GET_MEMBER_FOLLOWERS = gql`
	query GetMemberFollowers($input: FollowInquiry!) {
		getMemberFollowers(input: $input) {
			list {
				_id
				followingId
				followerId
				createdAt
				updatedAt
				meLiked {
					memberId
					likeRefId
					myFavorite
				}
				meFollowed {
					followingId
					followerId
					myFollowing
				}
				followerData {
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
					memberArticles
					memberPoints
					memberLikes
					memberViews
					memberComments
					memberFollowings
					memberFollowers
					memberRank
					memberWarnings
					memberBlocks
					deletedAt
					createdAt
					updatedAt
				}
			}
			metaCounter {
				total
			}
		}
	}
`;

export const GET_MEMBER_FOLLOWINGS = gql`
	query GetMemberFollowings($input: FollowInquiry!) {
		getMemberFollowings(input: $input) {
			list {
				_id
				followingId
				followerId
				createdAt
				updatedAt
				followingData {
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
					memberArticles
					memberPoints
					memberLikes
					memberViews
					memberComments
					memberFollowings
					memberFollowers
					memberRank
					memberWarnings
					memberBlocks
					deletedAt
					createdAt
					updatedAt
					accessToken
				}
				meLiked {
					memberId
					likeRefId
					myFavorite
				}
				meFollowed {
					followingId
					followerId
					myFollowing
				}
			}
			metaCounter {
				total
			}
		}
	}
`;

/**************************
 *       ITINERARY        *
 *************************/

export const GET_MY_ITINERARIES = gql`
  query GetMyItineraries($input: ItinerariesInquiry!) {
    getMyItineraries(input: $input) {
      list {
        _id
        destination
        days
        budget
        people
        interests
        itineraryStatus
        createdAt
        generatedPlan
      }
      metaCounter
    }
  }
`;

/**************************
 *      MY REVIEWS        *
 *************************/

export const GET_MY_REVIEWS = gql`
  query GetMyReviews($input: ReviewsInquiry!) {
    getMyReviews(input: $input) {
      list {
        _id
        reviewContent
        reviewRating
        reviewGroup
        reviewStatus
        reviewLikes
        tourId
        createdAt
        tourData {
          tourTitle
          tourImages
        }
      }
      metaCounter
    }
  }
`;

/**************************
 *     NOTIFICATIONS      *
 *************************/

export const GET_MY_NOTIFICATIONS = gql`
  query GetNotifications($input: NotificationsInquiry!) {
    getNotifications(input: $input) {
      list {
        _id
        notificationType
        notificationStatus
        notificationGroup
        notificationTitle
        notificationDesc
        authorId
        receiverId
        createdAt
      }
      metaCounter
    }
  }
`;

export const GET_UNREAD_NOTIFICATIONS_COUNT = gql`
  query GetUnreadNotificationsCount {
    getUnreadNotificationsCount
  }
`;

export const GET_RECOMMENDED_DESTINATIONS = gql`
  query GetRecommendedDestinations($input: RecommendedDestinationsInput!) {
    getRecommendedDestinations(input: $input) {
      name
      country
      matchPercent
      desc
      fromPrice
      categories
    }
  }
`;
