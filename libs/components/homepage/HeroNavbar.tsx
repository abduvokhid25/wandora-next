import React, { MouseEvent, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Button, IconButton, Menu, MenuItem } from '@mui/material';
import { motion } from 'framer-motion';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import AdminPanelSettingsRoundedIcon from '@mui/icons-material/AdminPanelSettingsRounded';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import LanguageRoundedIcon from '@mui/icons-material/LanguageRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
import { useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import { getJwtToken, logOut, updateUserInfo } from '../../auth';
import { REACT_APP_API_URL } from '../../config';
import { MemberType } from '../../enums/member.enum';

interface HeroNavItem {
	label: string;
	href: string;
	isActive?: boolean;
}

const navItems: HeroNavItem[] = [
	{ label: 'Home', href: '/', isActive: true },
	{ label: 'Destinations', href: '/explore' },
	{ label: 'Tours', href: '/tours' },
	{ label: 'AI Planner', href: '/planner' },
	{ label: 'Guides', href: '/guides' },
	{ label: 'My Page', href: '/mypage?category=myProfile' },
];

const languages = [
	{ id: 'en', label: 'EN', menuLabel: 'English' },
	{ id: 'kr', label: 'KR', menuLabel: 'Korean' },
	{ id: 'ru', label: 'RU', menuLabel: 'Russian' },
];

const HeroNavbar = () => {
	const router = useRouter();
	const user = useReactiveVar(userVar);
	const [lang, setLang] = useState('en');
	const [languageAnchor, setLanguageAnchor] = useState<null | HTMLElement>(null);
	const [profileAnchor, setProfileAnchor] = useState<null | HTMLElement>(null);
	const [mobileOpen, setMobileOpen] = useState(false);

	useEffect(() => {
		const savedLocale = localStorage.getItem('locale') || 'en';
		localStorage.setItem('locale', savedLocale);
		setLang(savedLocale);
		const jwt = getJwtToken();
		if (jwt) updateUserInfo(jwt);
	}, []);

	const selectedLanguage = languages.find((item) => item.id === lang) || languages[0];

	const openLanguageMenu = (event: MouseEvent<HTMLElement>) => {
		setLanguageAnchor(event.currentTarget);
	};

	const closeLanguageMenu = () => setLanguageAnchor(null);

	const chooseLanguage = useCallback(
		async (locale: string) => {
			setLang(locale);
			localStorage.setItem('locale', locale);
			setLanguageAnchor(null);
			await router.push(router.asPath, router.asPath, { locale });
		},
		[router],
	);

	const profileImage = user?.memberImage
		? `${REACT_APP_API_URL}/${user.memberImage}`
		: '/img/profile/defaultUser.svg';
	const goToDashboard = async () => {
		setProfileAnchor(null);
		await router.push('/dashboard');
	};

	return (
		<motion.div
			className="hero-navbar-wrap"
			initial={{ opacity: 0, y: -16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
		>
			<div className="hero-navbar">
				<Link href="/" className="hero-navbar__brand" aria-label="Ventura home">
					<span className="hero-navbar__spark">
						<AutoAwesomeIcon />
					</span>
					<span>VENTURA</span>
				</Link>

				<nav className="hero-navbar__links" aria-label="Home navigation">
					{navItems.map((item) => (
						<Link
							key={item.label}
							href={item.href}
							className={`hero-navbar__link${item.isActive ? ' is-active' : ''}`}
						>
							{item.label}
						</Link>
					))}
				</nav>

				<div className="hero-navbar__actions">
					<Link href="/mypage" className="hero-navbar__saved">
						<FavoriteBorderRoundedIcon />
						<span>Saved</span>
					</Link>

					<Button
						disableRipple
						className="hero-navbar__language"
						onClick={openLanguageMenu}
						startIcon={<LanguageRoundedIcon />}
						endIcon={<KeyboardArrowDownRoundedIcon />}
					>
						{selectedLanguage.label}
					</Button>

					{user?._id ? (
						<button
							type="button"
							className="hero-navbar__avatar"
							onClick={(event) => setProfileAnchor(event.currentTarget)}
							aria-label="Open account menu"
						>
							<img src={profileImage} alt="" />
						</button>
					) : (
						<Link href="/login" className="hero-navbar__signin">
							<PersonOutlineRoundedIcon />
							<span>Login</span>
						</Link>
					)}

					<IconButton
						className="hero-navbar__menu-button"
						onClick={() => setMobileOpen((current) => !current)}
						aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
					>
						{mobileOpen ? <CloseRoundedIcon /> : <MenuRoundedIcon />}
					</IconButton>
				</div>
			</div>

			{mobileOpen && (
				<div className="hero-navbar__mobile-panel">
					{navItems.map((item) => (
						<Link key={item.label} href={item.href} onClick={() => setMobileOpen(false)}>
							{item.label}
						</Link>
					))}
					<Link href="/mypage" onClick={() => setMobileOpen(false)}>
						Saved
					</Link>
				</div>
			)}

			<Menu
				anchorEl={languageAnchor}
				open={Boolean(languageAnchor)}
				onClose={closeLanguageMenu}
				className="hero-navbar-menu"
			>
				{languages.map((item) => (
					<MenuItem key={item.id} onClick={() => chooseLanguage(item.id)}>
						<img className="hero-navbar-menu__flag" src={`/img/flag/lang${item.id}.png`} alt="" />
						{item.menuLabel}
					</MenuItem>
				))}
			</Menu>

			<Menu
				anchorEl={profileAnchor}
				open={Boolean(profileAnchor)}
				onClose={() => setProfileAnchor(null)}
				className="hero-navbar-menu"
			>
				{user?.memberType === MemberType.ADMIN ? (
					<MenuItem onClick={() => { setProfileAnchor(null); void router.push('/_admin/users'); }}>
						<AdminPanelSettingsRoundedIcon fontSize="small" />
						Admin Panel
					</MenuItem>
				) : user?.memberType === MemberType.GUIDE ? (
					<MenuItem onClick={() => { setProfileAnchor(null); void router.push('/agent'); }}>
						<DashboardRoundedIcon fontSize="small" />
						Guide Panel
					</MenuItem>
				) : (
					<MenuItem onClick={goToDashboard}>
						<DashboardRoundedIcon fontSize="small" />
						Dashboard
					</MenuItem>
				)}
				<MenuItem onClick={() => logOut()}>
					<LogoutRoundedIcon fontSize="small" />
					Logout
				</MenuItem>
			</Menu>
		</motion.div>
	);
};

export default HeroNavbar;
