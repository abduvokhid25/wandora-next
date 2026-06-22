import { TourDestination, TourStatus, TourType } from '../../enums/tour.enum';
import { Direction } from '../../enums/common.enum';

export interface TourInput {
	tourType: TourType;
	tourDestination: TourDestination;
	tourTitle: string;
	tourPrice: number;
	tourDuration: number;
	tourMaxGuests: number;
	tourImages: string[];
	tourDesc?: string;
	tourIncludes?: string[];
	tourBarter?: boolean;
	tourRent?: boolean;
	guidedId?: string;
}

interface TourSearch {
	memberId?: string;
	guidedId?: string;
	destinationList?: TourDestination[];
	typeList?: TourType[];
	pricesRange?: Range;
	periodsRange?: PeriodsRange;
	guestsRange?: Range;
	durationsRange?: Range;
	ratingsRange?: Range;
	roomsList?: number[];
	bedsList?: number[];
	options?: string[];
	squaresRange?: Range;
	text?: string;
}

export interface ToursInquiry {
	page: number;
	limit: number;
	sort?: string;
	direction?: Direction;
	search: TourSearch;
}

interface AgentTourSearch {
	tourStatus?: TourStatus;
}

export interface AgentToursInquiry {
	page: number;
	limit: number;
	sort?: string;
	direction?: Direction;
	search: AgentTourSearch;
}

interface AllToursSearch {
	tourStatus?: TourStatus;
	tourDestinationList?: TourDestination[];
}

export interface AllToursInquiry {
	page: number;
	limit: number;
	sort?: string;
	direction?: Direction;
	search: AllToursSearch;
}

interface Range {
	start: number;
	end: number;
}

interface PeriodsRange {
	start: Date | number;
	end: Date | number;
}
