import { gql } from '@apollo/client';

const BOOKING_MEMBER_FIELDS = `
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
  tourData {
    tourTitle
    tourImages
    tourDestination
    tourDuration
  }
  memberData {
    _id
    memberNick
    memberFullName
    memberImage
    memberPhone
  }
`;

/**************************
 *     AGENT STATS        *
 *************************/

export const GET_AGENT_STATS = gql`
  query GetAgentStats {
    getAgentStats {
      totalBookings
      totalCustomers
      totalEarnings
      agentEarnings
      avgRating
      recentBookings {
        ${BOOKING_MEMBER_FIELDS}
      }
      topTours {
        _id
        tourTitle
        tourImages
        tourDestination
        tourPrice
        tourRating
        tourDuration
        bookingCount
      }
      recentReviews {
        _id
        reviewContent
        reviewRating
        reviewStatus
        tourId
        createdAt
        memberData {
          _id
          memberNick
          memberFullName
          memberImage
        }
        tourData {
          tourTitle
          tourImages
        }
      }
    }
  }
`;

/**************************
 *     AGENT TOURS        *
 *************************/

export const GET_AGENT_TOURS = gql`
  query GetAgentTours($input: AgentToursInquiry!) {
    getAgentTours(input: $input) {
      list {
        _id
        tourTitle
        tourStatus
        tourDestination
        tourType
        tourPrice
        tourDuration
        tourRating
        tourImages
        tourViews
        tourLikes
        bookingCount
        createdAt
      }
      metaCounter {
        total
      }
    }
  }
`;

/**************************
 *    AGENT BOOKINGS      *
 *************************/

export const GET_AGENT_BOOKINGS = gql`
  query GetAgentBookings($input: AgentBookingsInquiry!) {
    getAgentBookings(input: $input) {
      list {
        ${BOOKING_MEMBER_FIELDS}
      }
      metaCounter
    }
  }
`;

/**************************
 *   AGENT CUSTOMERS      *
 *************************/

export const GET_AGENT_CUSTOMERS = gql`
  query GetAgentCustomers($page: Int!, $limit: Int!) {
    getAgentCustomers(page: $page, limit: $limit) {
      list {
        memberId
        memberNick
        memberFullName
        memberImage
        totalBookings
        totalSpent
        lastBookingDate
      }
      metaCounter
    }
  }
`;

/**************************
 *    AGENT REVIEWS       *
 *************************/

export const GET_AGENT_REVIEWS = gql`
  query GetAgentReviews($input: ReviewsInquiry!) {
    getAgentReviews(input: $input) {
      list {
        _id
        reviewContent
        reviewRating
        reviewStatus
        reviewLikes
        tourId
        createdAt
        memberData {
          _id
          memberNick
          memberFullName
          memberImage
        }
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
 *    AGENT EARNINGS      *
 *************************/

export const GET_AGENT_EARNINGS = gql`
  query GetAgentEarnings {
    getAgentEarnings {
      totalEarnings
      agentEarnings
      pendingPayout
      byDay {
        date
        amount
      }
      byTour {
        tourId
        tourTitle
        totalAmount
        agentAmount
        bookingCount
      }
    }
  }
`;

/**************************
 *    CONVERSATIONS       *
 *************************/

export const GET_CONVERSATIONS = gql`
  query GetConversations($input: ConversationsInquiry!) {
    getConversations(input: $input) {
      list {
        _id
        agentId
        customerId
        lastMessage
        lastMessageAt
        conversationStatus
        unreadCount
        customerData {
          _id
          memberNick
          memberFullName
          memberImage
        }
        agentData {
          _id
          memberNick
          memberFullName
          memberImage
        }
      }
      metaCounter
    }
  }
`;

export const GET_MESSAGES = gql`
  query GetMessages($input: MessagesInquiry!) {
    getMessages(input: $input) {
      list {
        _id
        conversationId
        senderId
        receiverId
        text
        messageStatus
        createdAt
        senderData {
          _id
          memberNick
          memberFullName
          memberImage
        }
      }
      metaCounter
    }
  }
`;
