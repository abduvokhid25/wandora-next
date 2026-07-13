import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import Head from 'next/head';
import Top from '../Top';
import Footer from '../Footer';
import { Stack } from '@mui/material';
import { getJwtToken, updateUserInfo } from '../../auth';
import Chat from '../Chat';
import ChatbotWidget from '../chatbot/ChatbotWidget';
import { useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import { useTranslation } from 'next-i18next';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const withLayoutBasic = (Component: any) => {
	return (props: any) => {
		const router = useRouter();
		const { t, i18n } = useTranslation('common');
		const device = useDeviceDetect();
		const [authHeader, setAuthHeader] = useState<boolean>(false);
		const user = useReactiveVar(userVar);
		const hasCustomPageHero =
			router.pathname === '/tours' ||
			router.pathname === '/explore' ||
			router.pathname === '/guides/detail' ||
			router.pathname === '/cs' ||
			router.pathname === '/faq' ||
			router.pathname === '/terms' ||
			router.pathname === '/privacy' ||
			router.pathname === '/about';
		const hidePageHero = hasCustomPageHero || router.pathname === '/login' || router.pathname === '/signup';
		const pageHeroImage = '/img/hero/ChatGPT Image Jun 18, 2026, 10_11_04 PM.png';

		const memoizedValues = useMemo(() => {
			let title = '',
				desc = '',
				bgImage = pageHeroImage;

			switch (router.pathname) {
				case '/tours':
					title = 'Explore Tours';
					desc = 'Handpicked journeys designed for unforgettable experiences';
					break;
				case '/explore':
					title = 'Destinations';
					desc = 'Explore countries, cities, and curated travel ideas';
					break;
				case '/guides':
					title = 'Guides';
					desc = 'Meet experienced travel experts for your next journey';
					break;
				case '/guides/detail':
					title = 'Guide Details';
					desc = 'Explore guide profiles, stories, and trusted travel support';
					break;
				case '/mypage':
					title = 'My Page';
					desc = 'Manage your saved tours, bookings, and profile';
					break;
				case '/community':
					title = 'Community';
					desc = 'Travel stories, tips, and inspiration from Ventura';
					break;
				case '/community/detail':
					title = 'Community Detail';
					desc = 'Read the full story from the Ventura community';
					break;
				case '/planner':
					title = 'AI Planner';
					desc = 'Find matching destinations or build a day-by-day plan with Ventura AI';
					break;
				case '/cs':
					title = 'Contact';
					desc = 'We are here to help plan a smoother journey';
					break;
				case '/faq':
					title = 'FAQ';
					desc = 'Find answers to the most common questions about Ventura';
					break;
				case '/terms':
					title = 'Terms of Service';
					desc = 'Please read our terms carefully before using Ventura';
					break;
				case '/privacy':
					title = 'Privacy Policy';
					desc = 'How we collect, use and protect your information';
					break;
				case '/about':
					title = 'About Us';
					desc = 'The story and mission behind Ventura';
					break;
				case '/login':
					title = 'Login';
					desc = 'Sign in to save tours and manage your travel plans';
					setAuthHeader(true);
					break;
				case '/signup':
					title = 'Sign Up';
					desc = 'Create your Ventura account to save tours and book faster';
					setAuthHeader(true);
					break;
				case '/member':
					title = 'Member Page';
					desc = 'Discover Ventura travelers and their activity';
					break;
				default:
					break;
			}

			return { title, desc, bgImage };
		}, [router.pathname]);

		/** LIFECYCLES **/
		useEffect(() => {
			const jwt = getJwtToken();
			if (jwt) updateUserInfo(jwt);
		}, []);

		/** HANDLERS **/

		if (device == 'mobile') {
			return (
				<>
					<Head>
						<title>Ventura</title>
						<meta name={'title'} content={`Ventura`} />
					</Head>
					<Stack id="mobile-wrap">
						<Stack id={'top'}>
							<Top />
						</Stack>

						{!hidePageHero && (
							<Stack
								className={`header-basic ${authHeader && 'auth'}`}
								style={{
									backgroundImage: `url("${memoizedValues.bgImage}")`,
									backgroundSize: 'cover',
									backgroundPosition: 'center 68%',
								}}
							>
								<Stack className={'container'}>
									<strong>{t(memoizedValues.title)}</strong>
									<span>{t(memoizedValues.desc)}</span>
								</Stack>
							</Stack>
						)}

						<Stack id={'main'}>
							<Component {...props} />
						</Stack>

						<Stack id={'footer'}>
							<Footer />
						</Stack>
					</Stack>
				</>
			);
		} else {
			return (
				<>
					<Head>
						<title>Ventura</title>
						<meta name={'title'} content={`Ventura`} />
					</Head>
					<Stack id="pc-wrap">
						<Stack id={'top'}>
							<Top />
						</Stack>

						{!hidePageHero && (
							<Stack
								className={`header-basic ${authHeader && 'auth'}`}
								style={{
									backgroundImage: `url("${memoizedValues.bgImage}")`,
									backgroundSize: 'cover',
									backgroundPosition: 'center 68%',
								}}
							>
								<Stack className={'container'}>
									<strong>{t(memoizedValues.title)}</strong>
									<span>{t(memoizedValues.desc)}</span>
								</Stack>
							</Stack>
						)}

						<Stack id={'main'}>
							<Component {...props} />
						</Stack>

						<Chat />
						<ChatbotWidget />

						<Stack id={'footer'}>
							<Footer />
						</Stack>
					</Stack>
				</>
			);
		}
	};
};

export default withLayoutBasic;
