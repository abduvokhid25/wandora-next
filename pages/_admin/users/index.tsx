import React, { useCallback, useState } from 'react';
import type { NextPage } from 'next';
import withAdminLayout from '../../../libs/components/layout/LayoutAdmin';
import { MemberPanelList } from '../../../libs/components/admin/users/MemberList';
import {
	Box, Button, InputAdornment, MenuItem, OutlinedInput,
	Pagination, Select, Typography,
} from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import HowToRegOutlinedIcon from '@mui/icons-material/HowToRegOutlined';
import PersonAddAltOutlinedIcon from '@mui/icons-material/PersonAddAltOutlined';
import PersonOffOutlinedIcon from '@mui/icons-material/PersonOffOutlined';
import PublicOutlinedIcon from '@mui/icons-material/PublicOutlined';
import { MembersInquiry } from '../../../libs/types/member/member.input';
import { Member } from '../../../libs/types/member/member';
import { MemberStatus, MemberType } from '../../../libs/enums/member.enum';
import { sweetErrorHandling } from '../../../libs/sweetAlert';
import { MemberUpdate } from '../../../libs/types/member/member.update';
import { useMutation, useQuery } from '@apollo/client';
import { UPDATE_MEMBER_BY_ADMIN } from '../../../apollo/admin/mutation';
import { GET_ALL_MEMBERS_BY_ADMIN } from '../../../apollo/admin/query';
import { T } from '../../../libs/types/common';

const STATS = [
	{ label: 'Total Members',    value: '5,492', change: '+9.7%',  up: true,  icon: <PeopleOutlineIcon />,         bg: '#ede9fe', color: '#7c3aed' },
	{ label: 'Active Members',   value: '4,892', change: '+8.3%',  up: true,  icon: <HowToRegOutlinedIcon />,      bg: '#d1fae5', color: '#059669' },
	{ label: 'New Members',      value: '320',   change: '+11.2%', up: true,  icon: <PersonAddAltOutlinedIcon />,  bg: '#fef3c7', color: '#d97706' },
	{ label: 'Inactive Members', value: '280',   change: '-3.1%',  up: false, icon: <PersonOffOutlinedIcon />,     bg: '#fee2e2', color: '#dc2626' },
	{ label: 'Countries',        value: '72',    change: null,     up: true,  icon: <PublicOutlinedIcon />,        bg: '#e0f2fe', color: '#0284c7' },
];

const ROLE_OPTIONS   = ['All Roles', 'Traveler', 'Guide', 'Admin'];
const STATUS_OPTIONS = ['All Status', 'Active', 'Blocked', 'Deleted'];

const AdminUsers: NextPage = ({ initialInquiry, ...props }: any) => {
	const [anchorEl, setAnchorEl]             = useState<Record<string, HTMLElement | null>>({});
	const [membersInquiry, setMembersInquiry] = useState<MembersInquiry>(initialInquiry);
	const [members, setMembers]               = useState<Member[]>([]);
	const [membersTotal, setMembersTotal]     = useState<number>(0);
	const [searchText, setSearchText]         = useState('');
	const [roleFilter, setRoleFilter]         = useState('All Roles');
	const [statusFilter, setStatusFilter]     = useState('All Status');

	/** Apollo **/
	const [updateMemberByAdmin] = useMutation(UPDATE_MEMBER_BY_ADMIN);

	const { refetch: getAllMembersRefetch } = useQuery(GET_ALL_MEMBERS_BY_ADMIN, {
		fetchPolicy: 'network-only',
		variables: { input: membersInquiry },
		notifyOnNetworkStatusChange: true,
		onCompleted: (data: T) => {
			setMembers(data?.getAllMembersByAdmin?.list ?? []);
			setMembersTotal(data?.getAllMembersByAdmin?.metaCounter[0]?.total ?? 0);
		},
	});

	/** Handlers **/
	const menuIconClickHandler = (e: React.MouseEvent<HTMLElement>, key: string) => {
		setAnchorEl((prev) => ({ ...prev, [key]: e.currentTarget }));
	};

	const menuIconCloseHandler = () => setAnchorEl({});

	const updateMemberHandler = async (updateData: MemberUpdate) => {
		try {
			await updateMemberByAdmin({ variables: { input: updateData } });
			menuIconCloseHandler();
			await getAllMembersRefetch({ input: membersInquiry });
		} catch (err: any) {
			menuIconCloseHandler();
			sweetErrorHandling(err).then();
		}
	};

	const searchHandler = useCallback(() => {
		const roleMap: Record<string, MemberType | undefined> = {
			Traveler: MemberType.USER,
			Guide:    MemberType.GUIDE,
			Admin:    MemberType.ADMIN,
		};
		const statusMap: Record<string, MemberStatus | undefined> = {
			Active:  MemberStatus.ACTIVE,
			Blocked: MemberStatus.BLOCK,
			Deleted: MemberStatus.DELETE,
		};
		setMembersInquiry({
			...membersInquiry,
			page: 1,
			search: {
				...(searchText             ? { text: searchText }                    : {}),
				...(roleMap[roleFilter]    ? { memberType: roleMap[roleFilter] }     : {}),
				...(statusMap[statusFilter] ? { memberStatus: statusMap[statusFilter] } : {}),
			},
		});
	}, [searchText, roleFilter, statusFilter, membersInquiry]);

	const pageChangeHandler = (_: any, page: number) => {
		setMembersInquiry({ ...membersInquiry, page });
	};

	const totalPages  = Math.ceil(membersTotal / membersInquiry.limit);
	const showingFrom = membersTotal === 0 ? 0 : (membersInquiry.page - 1) * membersInquiry.limit + 1;
	const showingTo   = Math.min(membersInquiry.page * membersInquiry.limit, membersTotal);

	return (
		<Box className="adDashboard">
			{/* Header */}
			<Box className="adHeader">
				<Box>
					<Typography className="adPageTitle">Members Management</Typography>
					<Typography className="adPageSub">Manage all registered members on the platform.</Typography>
				</Box>
				<Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
					<Button
						startIcon={<FileDownloadOutlinedIcon />}
						sx={{ fontSize: 13, fontWeight: 500, borderRadius: '8px', border: '1px solid #e2e8f0', color: '#475569', textTransform: 'none', background: '#fff', '&:hover': { background: '#f8fafc' } }}
					>
						Export
					</Button>
					<Button
						variant="contained"
						startIcon={<AddRoundedIcon />}
						sx={{ fontSize: 13, fontWeight: 600, borderRadius: '8px', background: '#4f46e5', textTransform: 'none', boxShadow: 'none', '&:hover': { background: '#4338ca', boxShadow: 'none' } }}
					>
						Add New Member
					</Button>
				</Box>
			</Box>

			{/* Stats */}
			<Box className="adStatsRow" sx={{ gridTemplateColumns: 'repeat(5, 1fr)', mb: 2.5 }}>
				{STATS.map((s) => (
					<Box key={s.label} className="adStatCard">
						<Box className="adStatIcon" sx={{ background: s.bg, color: s.color }}>{s.icon}</Box>
						<Box className="adStatInfo">
							<Typography className="adStatLabel">{s.label}</Typography>
							<Typography className="adStatValue">{s.value}</Typography>
							{s.change && (
								<Box sx={{ display: 'flex', alignItems: 'center', gap: '3px', mt: '2px' }}>
									{s.up
										? <TrendingUpIcon sx={{ fontSize: 13, color: '#16a34a' }} />
										: <TrendingDownIcon sx={{ fontSize: 13, color: '#dc2626' }} />}
									<span style={{ fontSize: 11, fontWeight: 600, color: s.up ? '#16a34a' : '#dc2626' }}>{s.change}</span>
									<span className="adStatChangeSub"> vs last 7 days</span>
								</Box>
							)}
						</Box>
					</Box>
				))}
			</Box>

			{/* Table card */}
			<Box className="adCard" sx={{ p: 0, overflow: 'hidden' }}>
				{/* Filters */}
				<Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 2.5, py: 2, borderBottom: '1px solid #f1f5f9', flexWrap: 'wrap' }}>
					<OutlinedInput
						placeholder="Search members..."
						value={searchText}
						onChange={(e) => setSearchText(e.target.value)}
						onKeyDown={(e) => e.key === 'Enter' && searchHandler()}
						size="small"
						startAdornment={<InputAdornment position="start"><SearchRoundedIcon sx={{ fontSize: 17, color: '#94a3b8' }} /></InputAdornment>}
						sx={{ width: 220, fontSize: 13, borderRadius: '8px', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}
					/>
					<Select
						value={roleFilter}
						onChange={(e) => setRoleFilter(e.target.value)}
						size="small"
						sx={{ fontSize: 13, borderRadius: '8px', minWidth: 120, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}
					>
						{ROLE_OPTIONS.map((r) => <MenuItem key={r} value={r} sx={{ fontSize: 13 }}>{r}</MenuItem>)}
					</Select>
					<Select
						value={statusFilter}
						onChange={(e) => setStatusFilter(e.target.value)}
						size="small"
						sx={{ fontSize: 13, borderRadius: '8px', minWidth: 120, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}
					>
						{STATUS_OPTIONS.map((s) => <MenuItem key={s} value={s} sx={{ fontSize: 13 }}>{s}</MenuItem>)}
					</Select>
					<Button
						startIcon={<TuneRoundedIcon />}
						onClick={searchHandler}
						sx={{ fontSize: 13, fontWeight: 500, borderRadius: '8px', border: '1px solid #e2e8f0', color: '#475569', textTransform: 'none', background: '#fff', '&:hover': { background: '#f8fafc' } }}
					>
						More Filters
					</Button>
				</Box>

				{/* Table */}
				<MemberPanelList
					members={members}
					anchorEl={anchorEl}
					menuIconClickHandler={menuIconClickHandler}
					menuIconCloseHandler={menuIconCloseHandler}
					updateMemberHandler={updateMemberHandler}
				/>

				{/* Pagination */}
				<Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3, py: 2, borderTop: '1px solid #f1f5f9' }}>
					<Typography sx={{ fontSize: 12, color: '#64748b' }}>
						{membersTotal > 0 ? `Showing ${showingFrom} to ${showingTo} of ${membersTotal} members` : 'No results'}
					</Typography>
					{totalPages > 1 && (
						<Pagination
							count={totalPages}
							page={membersInquiry.page}
							onChange={pageChangeHandler}
							size="small"
							sx={{
								'& .MuiPaginationItem-root': { fontSize: 12, borderRadius: '6px' },
								'& .Mui-selected': { background: '#4f46e5 !important', color: '#fff' },
							}}
						/>
					)}
				</Box>
			</Box>
		</Box>
	);
};

AdminUsers.defaultProps = {
	initialInquiry: {
		page: 1,
		limit: 10,
		sort: 'createdAt',
		search: {},
	},
};

export default withAdminLayout(AdminUsers);
