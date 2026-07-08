import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { getJwtToken, logOut, updateUserInfo } from '../auth';
import { MemberType } from '../enums/member.enum';
import { Stack, Box, Button, MenuItem, Menu } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import { MenuProps } from '@mui/material/Menu';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import LanguageRoundedIcon from '@mui/icons-material/LanguageRounded';
import AdminPanelSettingsRoundedIcon from '@mui/icons-material/AdminPanelSettingsRounded';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import { Logout } from '@mui/icons-material';
import useDeviceDetect from '../hooks/useDeviceDetect';
import Link from 'next/link';
import { useReactiveVar } from '@apollo/client';
import { userVar } from '../../apollo/store';
import { REACT_APP_API_URL } from '../config';

const Top = () => {
	const device = useDeviceDetect();
	const user = useReactiveVar(userVar);
	const { t } = useTranslation('common');
	const router = useRouter();

	const [anchorEl2, setAnchorEl2] = useState<null | HTMLElement>(null);
	const [lang, setLang] = useState<string | null>('en');
	const drop = Boolean(anchorEl2);
	const [colorChange, setColorChange] = useState(false);
	const [bgColor, setBgColor] = useState<boolean>(false);
	const [logoutAnchor, setLogoutAnchor] = useState<null | HTMLElement>(null);
	const logoutOpen = Boolean(logoutAnchor);
	const isActiveRoute = (path: string) => router.pathname === path || router.pathname.startsWith(`${path}/`);

	/** LIFECYCLES **/
	useEffect(() => {
		if (localStorage.getItem('locale') === null) {
			localStorage.setItem('locale', 'en');
			setLang('en');
		} else {
			setLang(localStorage.getItem('locale'));
		}
	}, [router]);

	useEffect(() => {
		switch (router.pathname) {
			case '/tours/detail':
				setBgColor(true);
				break;
			default:
				setBgColor(false);
				break;
		}
	}, [router]);

	useEffect(() => {
		const jwt = getJwtToken();
		if (jwt) updateUserInfo(jwt);
	}, []);

	/** HANDLERS **/
	const langClick = (e: any) => setAnchorEl2(e.currentTarget);
	const langClose = () => setAnchorEl2(null);

	const langChoice = useCallback(
		async (e: any) => {
			setLang(e.target.id);
			localStorage.setItem('locale', e.target.id);
			setAnchorEl2(null);
			await router.push(router.asPath, router.asPath, { locale: e.target.id });
		},
		[router],
	);
	const openDashboard = async () => {
		setLogoutAnchor(null);
		if (user?.memberType === MemberType.ADMIN) {
			await router.push('/_admin/users');
		} else if (user?.memberType === MemberType.GUIDE) {
			await router.push('/agent');
		} else {
			await router.push('/dashboard');
		}
	};

	const changeNavbarColor = () => {
		if (window.scrollY >= 50) {
			setColorChange(true);
		} else {
			setColorChange(false);
		}
	};

	const StyledMenu = styled((props: MenuProps) => (
		<Menu
			elevation={0}
			anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
			transformOrigin={{ vertical: 'top', horizontal: 'right' }}
			{...props}
		/>
	))(({ theme }) => ({
		'& .MuiPaper-root': {
			top: '109px',
			borderRadius: 6,
			marginTop: theme.spacing(1),
			minWidth: 160,
			color: theme.palette.mode === 'light' ? 'rgb(55, 65, 81)' : theme.palette.grey[300],
			boxShadow:
				'rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px',
			'& .MuiMenu-list': { padding: '4px 0' },
			'& .MuiMenuItem-root': {
				'& .MuiSvgIcon-root': {
					fontSize: 18,
					color: theme.palette.text.secondary,
					marginRight: theme.spacing(1.5),
				},
				'&:active': {
					backgroundColor: alpha(
						theme.palette.primary.main,
						theme.palette.action.selectedOpacity,
					),
				},
			},
		},
	}));

	if (typeof window !== 'undefined') {
		window.addEventListener('scroll', changeNavbarColor);
	}

	/** MOBILE **/
	if (device === 'mobile') {
		return (
			<Stack className={'top'}>
				<Link href={'/'}><div>{t('Home')}</div></Link>
				<Link href={'/tours'}><div>{t('Tours')}</div></Link>
				<Link href={'/guides'}><div>{t('Guides')}</div></Link>
				<Link href={'/community?articleCategory=FREE'}><div>{t('Community')}</div></Link>
				<Link href={'/cs'}><div>{t('CS')}</div></Link>
			</Stack>
		);
	}

	/** DESKTOP **/
	return (
		<Stack className={'navbar'}>
			<Stack className={`navbar-main ${colorChange ? 'transparent' : ''} ${bgColor ? 'transparent' : ''}`}>
				<Stack className={'container'}>

					{/* LOGO */}
					<Box component={'div'} className={'logo-box'}>
						<Link href={'/'}>
							<span className={'ventura-logo'}>
								<span className="ventura-logo__spark">
									<AutoAwesomeIcon />
								</span>
								VENTURA
							</span>
						</Link>
					</Box>

					{/* LINKS */}
					<Box component={'div'} className={'router-box'}>
						<Link href={'/'}><div className={router.pathname === '/' ? 'active' : ''}>{t('Home')}</div></Link>
						<Link href={'/explore'}><div className={isActiveRoute('/explore') ? 'active' : ''}>{t('Destinations')}</div></Link>
						<Link href={'/tours'}><div className={isActiveRoute('/tours') ? 'active' : ''}>{t('Tours')}</div></Link>
						<Link href={'/planner'}><div className={isActiveRoute('/planner') ? 'active' : ''}>AI Planner</div></Link>
						<Link href={'/guides'}><div className={isActiveRoute('/guides') ? 'active' : ''}>{t('Guides')}</div></Link>
						<Link href={'/mypage?category=myProfile'}><div className={isActiveRoute('/mypage') ? 'active' : ''}>My Page</div></Link>
					</Box>

					{/* USER BOX */}
					<Box component={'div'} className={'user-box'}>
						<Link href={'/mypage?category=my-favorites'}>
							<div className={'nav-saved-link'}>
								<FavoriteBorderRoundedIcon />
								<span>{t('Saved')}</span>
							</div>
						</Link>

						<Button
							disableRipple
							className="btn-lang"
							onClick={langClick}
							startIcon={<LanguageRoundedIcon />}
							endIcon={<KeyboardArrowDownRoundedIcon />}
						>
							{lang?.toUpperCase() || 'EN'}
						</Button>

						{user?._id ? (
							<>
								<div
									className={'login-user'}
									onClick={(event: any) => setLogoutAnchor(event.currentTarget)}
								>
									<img
										src={
											user?.memberImage
												? `${REACT_APP_API_URL}/${user?.memberImage}`
												: '/img/profile/defaultUser.svg'
										}
										alt=""
									/>
								</div>
								<Menu
									id="basic-menu"
									anchorEl={logoutAnchor}
									open={logoutOpen}
									onClose={() => setLogoutAnchor(null)}
									sx={{ mt: '5px' }}
								>
									<MenuItem onClick={openDashboard} sx={{ color: '#0b1b33', fontWeight: 600, fontSize: '14px', gap: '10px', minWidth: '150px' }}>
										{user?.memberType === MemberType.ADMIN
											? <AdminPanelSettingsRoundedIcon fontSize="small" style={{ color: '#b59661' }} />
											: <DashboardRoundedIcon fontSize="small" style={{ color: '#b59661' }} />}
										{user?.memberType === MemberType.ADMIN
											? 'Admin Panel'
											: user?.memberType === MemberType.GUIDE
											? 'Guide Panel'
											: 'Dashboard'}
									</MenuItem>
									<MenuItem onClick={() => logOut()} sx={{ color: '#0b1b33', fontWeight: 600, fontSize: '14px', gap: '10px', minWidth: '150px' }}>
										<Logout fontSize="small" />
										Logout
									</MenuItem>
								</Menu>
							</>
						) : (
							<Link href={'/login'}>
								<div className={'join-box'}>
									<AccountCircleOutlinedIcon />
									<span>{t('Login')}</span>
								</div>
							</Link>
						)}

						{/* NOTIFICATION + LANGUAGE */}
						<div className={'lan-box'}>
							<StyledMenu
								anchorEl={anchorEl2}
								open={drop}
								onClose={langClose}
								sx={{ position: 'absolute' }}
							>
								<MenuItem disableRipple onClick={langChoice} id="en">
									<img className="img-flag" src={'/img/flag/langen.png'} id="en" alt={'usaFlag'} />
									{t('English')}
								</MenuItem>
								<MenuItem disableRipple onClick={langChoice} id="kr">
									<img className="img-flag" src={'/img/flag/langkr.png'} id="kr" alt={'koreanFlag'} />
									{t('Korean')}
								</MenuItem>
								<MenuItem disableRipple onClick={langChoice} id="ru">
									<img className="img-flag" src={'/img/flag/langru.png'} id="ru" alt={'russiaFlag'} />
									{t('Russian')}
								</MenuItem>
							</StyledMenu>
						</div>
					</Box>

				</Stack>
			</Stack>
		</Stack>
	);
};

export default Top;
