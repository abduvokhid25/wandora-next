import React, { useState } from 'react';
import type { NextPage } from 'next';
import withAdminLayout from '../../../libs/components/layout/LayoutAdmin';
import { Box, Button, Chip, InputAdornment, OutlinedInput, Pagination, Typography } from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { TourPanelList } from '../../../libs/components/admin/tours/TourList';
import { AllToursInquiry } from '../../../libs/types/tour/tour.input';
import { Tour } from '../../../libs/types/tour/tour';
import { TourStatus } from '../../../libs/enums/tour.enum';
import { sweetConfirmAlert, sweetErrorHandling } from '../../../libs/sweetAlert';
import { TourUpdate } from '../../../libs/types/tour/tour.update';
import { useMutation, useQuery } from '@apollo/client';
import { UPDATE_TOUR_BY_ADMIN, REMOVE_TOUR_BY_ADMIN } from '../../../apollo/admin/mutation';
import { GET_ALL_TOURS_BY_ADMIN } from '../../../apollo/admin/query';
import { T } from '../../../libs/types/common';

const TABS = [
	{ label: 'All Tours',  value: 'ALL' },
	{ label: 'Published',  value: TourStatus.ACTIVE },
	{ label: 'Draft',      value: TourStatus.PAUSED },
	{ label: 'Inactive',   value: TourStatus.DELETE },
];

const AdminTours: NextPage = ({ initialInquiry, ...props }: any) => {
	const [anchorEl, setAnchorEl] = useState<[] | HTMLElement[]>([]);
	const [toursInquiry, setToursInquiry] = useState<AllToursInquiry>(initialInquiry);
	const [tours, setTours] = useState<Tour[]>([]);
	const [toursTotal, setToursTotal] = useState<number>(0);
	const [activeTab, setActiveTab] = useState('ALL');
	const [searchText, setSearchText] = useState('');

	const [updateTourByAdmin] = useMutation(UPDATE_TOUR_BY_ADMIN);
	const [removeTourByAdmin] = useMutation(REMOVE_TOUR_BY_ADMIN);

	const { refetch: getAllToursByAdminRefetch } = useQuery(GET_ALL_TOURS_BY_ADMIN, {
		fetchPolicy: 'network-only',
		variables: { input: toursInquiry },
		notifyOnNetworkStatusChange: true,
		onCompleted: (data: T) => {
			setTours(data?.getAllToursByAdmin?.list ?? []);
			setToursTotal(data?.getAllToursByAdmin?.metaCounter[0]?.total ?? 0);
		},
	});

	/** HANDLERS **/
	const tabChangeHandler = (value: string) => {
		setActiveTab(value);
		const newInquiry: AllToursInquiry = { ...toursInquiry, page: 1 };
		if (value === 'ALL') {
			delete newInquiry.search?.tourStatus;
		} else {
			newInquiry.search = { ...newInquiry.search, tourStatus: value as TourStatus };
		}
		setToursInquiry(newInquiry);
	};

	const menuIconClickHandler = (e: any, index: number) => {
		const temp = [...anchorEl] as HTMLElement[];
		temp[index] = e.currentTarget;
		setAnchorEl(temp);
	};

	const menuIconCloseHandler = () => setAnchorEl([]);

	const updateTourHandler = async (updateData: TourUpdate) => {
		try {
			await updateTourByAdmin({ variables: { input: updateData } });
			menuIconCloseHandler();
			await getAllToursByAdminRefetch({ input: toursInquiry });
		} catch (err: any) {
			menuIconCloseHandler();
			sweetErrorHandling(err).then();
		}
	};

	const removeTourHandler = async (id: string) => {
		try {
			if (await sweetConfirmAlert('Are you sure you want to remove this tour?')) {
				await removeTourByAdmin({ variables: { input: id } });
				await getAllToursByAdminRefetch({ input: toursInquiry });
			}
			menuIconCloseHandler();
		} catch (err: any) {
			sweetErrorHandling(err).then();
		}
	};

	const pageChangeHandler = (_: any, page: number) => {
		setToursInquiry({ ...toursInquiry, page });
	};

	const totalPages = Math.ceil(toursTotal / toursInquiry.limit);
	const showingFrom = (toursInquiry.page - 1) * toursInquiry.limit + 1;
	const showingTo = Math.min(toursInquiry.page * toursInquiry.limit, toursTotal);

	return (
		<Box className="adDashboard">
			{/* ── Page Header ── */}
			<Box className="adHeader">
				<Box>
					<Typography className="adPageTitle">All Tours</Typography>
					<Typography className="adPageSub">Manage all tours and experiences.</Typography>
				</Box>
				<Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
					<OutlinedInput
						placeholder="Search tours..."
						value={searchText}
						onChange={(e) => setSearchText(e.target.value)}
						size="small"
						startAdornment={<InputAdornment position="start"><SearchRoundedIcon sx={{ fontSize: 18, color: '#94a3b8' }} /></InputAdornment>}
						sx={{
							width: 200,
							fontSize: 13,
							borderRadius: '8px',
							background: '#fff',
							'& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' },
						}}
					/>
					<Button
						variant="outlined"
						startIcon={<TuneRoundedIcon />}
						sx={{
							fontSize: 13,
							fontWeight: 500,
							borderRadius: '8px',
							borderColor: '#e2e8f0',
							color: '#475569',
							background: '#fff',
							textTransform: 'none',
							'&:hover': { borderColor: '#cbd5e1', background: '#f8fafc' },
						}}
					>
						Filters
					</Button>
					<Button
						variant="contained"
						startIcon={<AddRoundedIcon />}
						sx={{
							fontSize: 13,
							fontWeight: 600,
							borderRadius: '8px',
							background: '#b59661',
							textTransform: 'none',
							boxShadow: 'none',
							'&:hover': { background: '#a07d4f', boxShadow: 'none' },
						}}
					>
						Add New Tour
					</Button>
				</Box>
			</Box>

			{/* ── Main card ── */}
			<Box className="adCard" sx={{ p: 0, overflow: 'hidden' }}>
				{/* Tabs */}
				<Box sx={{ display: 'flex', gap: 0, borderBottom: '1px solid #f1f5f9', px: 2, pt: 1 }}>
					{TABS.map((tab) => (
						<Box
							key={tab.value}
							onClick={() => tabChangeHandler(tab.value)}
							sx={{
								px: 2,
								py: 1.5,
								cursor: 'pointer',
								fontSize: 13,
								fontWeight: activeTab === tab.value ? 600 : 500,
								color: activeTab === tab.value ? '#b59661' : '#64748b',
								borderBottom: activeTab === tab.value ? '2px solid #b59661' : '2px solid transparent',
								mb: '-1px',
								whiteSpace: 'nowrap',
								transition: 'all 0.15s',
								'&:hover': { color: '#b59661' },
							}}
						>
							{tab.label}
							{tab.value === 'ALL' && toursTotal > 0 && (
								<Chip
									label={toursTotal}
									size="small"
									sx={{ ml: 0.8, height: 18, fontSize: 10, fontWeight: 600, background: '#f1f5f9', color: '#64748b' }}
								/>
							)}
						</Box>
					))}
				</Box>

				{/* Table */}
				<Box sx={{ px: 0 }}>
					<TourPanelList
						tours={tours}
						anchorEl={anchorEl}
						menuIconClickHandler={menuIconClickHandler}
						menuIconCloseHandler={menuIconCloseHandler}
						updateTourHandler={updateTourHandler}
						removeTourHandler={removeTourHandler}
					/>
				</Box>

				{/* Pagination */}
				<Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3, py: 2, borderTop: '1px solid #f1f5f9' }}>
					<Typography sx={{ fontSize: 12, color: '#64748b' }}>
						{toursTotal > 0 ? `Showing ${showingFrom} to ${showingTo} of ${toursTotal}` : 'No results'}
					</Typography>
					{totalPages > 1 && (
						<Pagination
							count={totalPages}
							page={toursInquiry.page}
							onChange={pageChangeHandler}
							size="small"
							sx={{
								'& .MuiPaginationItem-root': { fontSize: 12, borderRadius: '6px' },
								'& .Mui-selected': { background: '#b59661 !important', color: '#fff' },
							}}
						/>
					)}
				</Box>
			</Box>
		</Box>
	);
};

AdminTours.defaultProps = {
	initialInquiry: {
		page: 1,
		limit: 10,
		sort: 'createdAt',
		direction: 'DESC',
		search: {},
	},
};

export default withAdminLayout(AdminTours);
