import { TourDestination, TourStatus, TourType } from '../../enums/tour.enum';
import { Member } from '../member/member';

export interface MeLiked {
	memberId: string;
	likeRefId: string;
	myFavorite: boolean;
}

export interface TotalCounter {
	total: number;
}

export interface Tour {
	_id: string;
	tourType: TourType;
	tourStatus: TourStatus;
	tourDestination: TourDestination;
	tourTitle: string;
	tourPrice: number;
	tourDuration: number;
	tourMaxGuests: number;
	tourViews: number;
	tourLikes: number;
	tourComments: number;
	tourRank: number;
	tourRating?: number;
	tourImages: string[];
	tourDesc?: string;
	tourIncludes?: string[];
	tourBarter?: boolean;
	tourRent?: boolean;
	guidedId: string;
	deletedAt?: Date;
	createdAt: Date;
	updatedAt: Date;
	meLiked?: MeLiked[];
	memberData?: Member;
}

export interface Tours {
	list: Tour[];
	metaCounter: TotalCounter[];
}
