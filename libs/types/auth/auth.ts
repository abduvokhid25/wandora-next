import { MemberType } from '../../enums/member.enum';

export type AuthFeatureIcon = 'itinerary' | 'tours' | 'booking';

export interface AuthFeatureItem {
	icon: AuthFeatureIcon;
	title: string;
	subtitle: string;
}

export interface AuthImagePanelContent {
	imageUrl: string;
	title: string;
	subtitle: string;
	features: AuthFeatureItem[];
}

export interface LoginFormValues {
	nick: string;
	password: string;
	rememberMe: boolean;
}

export interface SignupFormValues {
	nick: string;
	countryCode: string;
	phone: string;
	password: string;
	confirmPassword: string;
	type: MemberType;
}

export interface AuthFormErrors {
	nick?: string;
	phone?: string;
	password?: string;
	confirmPassword?: string;
	type?: string;
	general?: string;
}
