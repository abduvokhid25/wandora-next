import React from 'react';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import KeyboardArrowRightRoundedIcon from '@mui/icons-material/KeyboardArrowRightRounded';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
import ReviewsOutlinedIcon from '@mui/icons-material/ReviewsOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import SpaceDashboardRoundedIcon from '@mui/icons-material/SpaceDashboardRounded';
import WalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';

interface DashboardIconProps {
	size?: number;
	className?: string;
	style?: React.CSSProperties;
}

const withSize = (Icon: React.ElementType) => {
	const SizedIcon = ({ size = 18, className, style }: DashboardIconProps) => (
		<Icon className={className} sx={{ fontSize: size, ...style }} />
	);

	return SizedIcon;
};

export const ArrowRight = withSize(KeyboardArrowRightRoundedIcon);
export const Calendar = withSize(CalendarMonthRoundedIcon);
export const Clock = withSize(AccessTimeRoundedIcon);
export const Dashboard = withSize(SpaceDashboardRoundedIcon);
export const Heart = withSize(FavoriteBorderRoundedIcon);
export const MapPin = withSize(LocationOnOutlinedIcon);
export const Notifications = withSize(NotificationsNoneRoundedIcon);
export const Profile = withSize(PersonOutlineRoundedIcon);
export const Reviews = withSize(ReviewsOutlinedIcon);
export const Sparkles = withSize(AutoAwesomeRoundedIcon);
export const Users = withSize(GroupsOutlinedIcon);
export const Wallet = withSize(WalletOutlinedIcon);
export const Bookings = withSize(CalendarMonthRoundedIcon);
export const Settings = withSize(SettingsOutlinedIcon);
export const LogoutIcon = withSize(LogoutRoundedIcon);
