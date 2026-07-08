import decodeJWT from 'jwt-decode';
import { initializeApollo } from '../../apollo/client';
import { userVar } from '../../apollo/store';
import { CustomJwtPayload } from '../types/customJwtPayload';
import { sweetMixinErrorAlert } from '../sweetAlert';
import { LOGIN, SIGN_UP } from '../../apollo/user/mutation';

export function getJwtToken(): string {
	if (typeof window === 'undefined') return '';
	return localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken') || '';
}

export function setJwtToken(token: string, rememberMe = true) {
	if (rememberMe) {
		localStorage.setItem('accessToken', token);
	} else {
		sessionStorage.setItem('accessToken', token);
	}
}

export const logIn = async (nick: string, password: string, rememberMe = false): Promise<void> => {
	try {
		const { jwtToken } = await requestJwtToken({ nick, password });

		if (jwtToken) {
			setJwtToken(jwtToken, rememberMe);
			window.localStorage.setItem('login', Date.now().toString());
			updateUserInfo(jwtToken);
		}
	} catch (err) {
		console.warn('login err', err);
		throw err;
	}
};

const requestJwtToken = async ({
	nick,
	password,
}: {
	nick: string;
	password: string;
}): Promise<{ jwtToken: string }> => {
	const apolloClient = await initializeApollo();

	try {
		const result = await apolloClient.mutate({
			mutation: LOGIN,
			variables: { input: { memberNick: nick, memberPassword: password } },
			fetchPolicy: 'network-only',
		});

		console.log('---------- login ----------');
		const { accessToken } = result?.data?.login;

		return { jwtToken: accessToken };
	} catch (err: any) {
		console.log('request token err', err.graphQLErrors);
		const code = err?.graphQLErrors?.[0]?.message;
		switch (code) {
			case 'NO_MEMBER_NICK':
				await sweetMixinErrorAlert('No account found with this nickname.');
				break;
			case 'WRONG_PASSWORD':
				await sweetMixinErrorAlert('Incorrect password. Please try again.');
				break;
			case 'BLOCKED_USER':
				await sweetMixinErrorAlert('This account has been blocked. Contact support.');
				break;
			default:
				await sweetMixinErrorAlert('Unable to log in. Please try again.');
		}
		throw new Error('Login Err');
	}
};

export const signUp = async (nick: string, password: string, phone: string, type: string): Promise<void> => {
	try {
		const { jwtToken } = await requestSignUpJwtToken({ nick, password, phone, type });

		if (jwtToken) {
			localStorage.setItem('accessToken', jwtToken);
			window.localStorage.setItem('login', Date.now().toString());
			updateUserInfo(jwtToken);
		}
	} catch (err) {
		console.warn('signup err', err);
		throw err;
	}
};

const requestSignUpJwtToken = async ({
	nick,
	password,
	phone,
	type,
}: {
	nick: string;
	password: string;
	phone: string;
	type: string;
}): Promise<{ jwtToken: string }> => {
	const apolloClient = await initializeApollo();

	try {
		const result = await apolloClient.mutate({
			mutation: SIGN_UP,
			variables: {
				input: { memberNick: nick, memberPassword: password, memberPhone: phone, memberType: type },
			},
			fetchPolicy: 'network-only',
		});

		console.log('---------- login ----------');
		const { accessToken } = result?.data?.signup;

		return { jwtToken: accessToken };
	} catch (err: any) {
		console.log('request signup token err', err.graphQLErrors);
		const code = err?.graphQLErrors?.[0]?.message;
		switch (code) {
			case 'USED_MEMBER_NICK_OR_PHONE':
				await sweetMixinErrorAlert('This nickname or phone number is already registered.');
				break;
			default:
				await sweetMixinErrorAlert('Unable to create account. Please try again.');
		}
		throw new Error('Login Err');
	}
};


export const updateUserInfo = (jwtToken: any) => {
	if (!jwtToken) return false;

	const claims = decodeJWT<CustomJwtPayload>(jwtToken);
	userVar({
		_id: claims._id ?? '',
		memberType: claims.memberType ?? '',
		memberStatus: claims.memberStatus ?? '',
		memberAuthType: claims.memberAuthType,
		memberPhone: claims.memberPhone ?? '',
		memberNick: claims.memberNick ?? '',
		memberFullName: claims.memberFullName ?? '',
		memberImage:
			claims.memberImage === null || claims.memberImage === undefined
				? '/img/profile/defaultUser.svg'
				: `${claims.memberImage}`,
		memberAddress: claims.memberAddress ?? '',
		memberDesc: claims.memberDesc ?? '',
		memberTours: claims.memberTours,
		memberRank: claims.memberRank,
		memberArticles: claims.memberArticles,
		memberPoints: claims.memberPoints,
		memberLikes: claims.memberLikes,
		memberViews: claims.memberViews,
		memberWarnings: claims.memberWarnings,
		memberBlocks: claims.memberBlocks,
	});
};

export const logOut = () => {
	deleteStorage();
	deleteUserInfo();
	window.location.reload();
};

const deleteStorage = () => {
	localStorage.removeItem('accessToken');
	sessionStorage.removeItem('accessToken');
	window.localStorage.setItem('logout', Date.now().toString());
};

const deleteUserInfo = () => {
	userVar({
		_id: '',
		memberType: '',
		memberStatus: '',
		memberAuthType: '',
		memberPhone: '',
		memberNick: '',
		memberFullName: '',
		memberImage: '',
		memberAddress: '',
		memberDesc: '',
		memberTours: 0,
		memberRank: 0,
		memberArticles: 0,
		memberPoints: 0,
		memberLikes: 0,
		memberViews: 0,
		memberWarnings: 0,
		memberBlocks: 0,
	});
};
