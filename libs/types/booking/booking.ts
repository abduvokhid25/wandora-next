import { Direction } from '../../enums/common.enum';

export interface BookingTourData {
	tourTitle: string;
	tourImages: string[];
	tourDestination: string;
	tourDuration: number;
}

export interface Booking {
	_id: string;
	bookingId?: string;
	tourId: string;
	memberId: string;
	travelDate: Date | string;
	guestCount: number;
	totalAmount: number;
	bookingStatus: string;
	paymentStatus: string;
	createdAt?: Date | string;
	updatedAt?: Date | string;
	tourData?: BookingTourData | null;
}

export interface BookingInquiry {
	page?: number;
	limit?: number;
	upcomingOnly?: boolean;
	sort?: string;
	direction?: Direction;
}
