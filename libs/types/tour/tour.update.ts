import { TourDestination, TourStatus, TourType } from '../../enums/tour.enum';

export interface TourUpdate {
	_id: string;
	tourType?: TourType;
	tourStatus?: TourStatus;
	tourDestination?: TourDestination;
	tourTitle?: string;
	tourPrice?: number;
	tourDuration?: number;
	tourMaxGuests?: number;
	tourImages?: string[];
	tourDesc?: string;
	tourIncludes?: string[];
	deletedAt?: Date;
}
