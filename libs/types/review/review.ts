import { Member } from '../member/member';

export interface Review {
	_id: string;
	reviewStatus: string;
	reviewGroup: string;
	reviewContent: string;
	reviewRating: number;
	reviewImages?: string[];
	memberId: string;
	tourId: string;
	memberData?: Member;
	createdAt: Date;
	updatedAt: Date;
}

export interface Reviews {
	list: Review[];
	metaCounter: number;
}
