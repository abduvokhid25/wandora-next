import React from 'react';
import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import CheckIcon from '@mui/icons-material/Check';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import DownloadIcon from '@mui/icons-material/Download';
import HomeIcon from '@mui/icons-material/Home';
import LockIcon from '@mui/icons-material/Lock';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import RemoveIcon from '@mui/icons-material/Remove';
import SecurityIcon from '@mui/icons-material/Security';
import StarIcon from '@mui/icons-material/Star';
import WalletIcon from '@mui/icons-material/AccountBalanceWallet';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';

interface CheckoutIconProps {
	size?: number;
	className?: string;
	fill?: string;
}

const withSize = (Icon: React.ElementType) => {
	const SizedIcon = ({ size = 18, className }: CheckoutIconProps) => <Icon className={className} sx={{ fontSize: size }} />;
	return SizedIcon;
};

export const ArrowLeft = withSize(ArrowBackIcon);
export const ArrowRight = withSize(ArrowForwardIcon);
export const Calendar = withSize(CalendarMonthOutlinedIcon);
export const Check = withSize(CheckIcon);
export const CheckCircle2 = withSize(CheckCircleOutlineIcon);
export const ChevronLeft = withSize(ChevronLeftIcon);
export const CreditCard = withSize(CreditCardIcon);
export const Download = withSize(DownloadIcon);
export const Home = withSize(HomeIcon);
export const Lock = withSize(LockIcon);
export const Mail = withSize(MailOutlineIcon);
export const MapPin = withSize(PlaceOutlinedIcon);
export const Minus = withSize(RemoveIcon);
export const Phone = withSize(PhoneOutlinedIcon);
export const Plus = withSize(AddIcon);
export const ShieldCheck = withSize(SecurityIcon);
export const Star = withSize(StarIcon);
export const User = withSize(PersonOutlineIcon);
export const Users = withSize(GroupsOutlinedIcon);
export const Wallet = withSize(WalletIcon);
