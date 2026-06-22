import React, { useEffect, useState } from 'react';
import type { NextPage } from 'next';
import withAdminLayout from '../../../libs/components/layout/LayoutAdmin';
import { Box, List, ListItem, Stack } from '@mui/material';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import { TabContext } from '@mui/lab';
import TablePagination from '@mui/material/TablePagination';
import { TourPanelList } from '../../../libs/components/admin/tours/TourList';
import { AllToursInquiry } from '../../../libs/types/tour/tour.input';
import { Tour } from '../../../libs/types/tour/tour';
import { TourDestination, TourStatus } from '../../../libs/enums/tour.enum';
import { sweetConfirmAlert, sweetErrorHandling } from '../../../libs/sweetAlert';
import { TourUpdate } from '../../../libs/types/tour/tour.update';
import { useMutation, useQuery } from '@apollo/client';
import { UPDATE_TOUR_BY_ADMIN, REMOVE_TOUR_BY_ADMIN } from '../../../apollo/admin/mutation';
import { GET_ALL_TOURS_BY_ADMIN } from '../../../apollo/admin/query';
import { T } from '../../../libs/types/common';

const AdminTours: NextPage = ({ initialInquiry, ...props }: any) => {
	const [anchorEl, setAnchorEl] = useState<[] | HTMLElement[]>([]);
	const [toursInquiry, setToursInquiry] = useState<AllToursInquiry>(initialInquiry);
	const [tours, setTours] = useState<Tour[]>([]);
	const [toursTotal, setToursTotal] = useState<number>(0);
	const [value, setValue] = useState(
		toursInquiry?.search?.tourStatus ? toursInquiry?.search?.tourStatus : 'ALL',
	);
	const [searchType, setSearchType] = useState('ALL');

	const [updateTourByAdmin] = useMutation(UPDATE_TOUR_BY_ADMIN);
const [removeTourByAdmin] = useMutation(REMOVE_TOUR_BY_ADMIN);

const {
  loading: getAllToursByAdminLoading,
  data: getAllToursByAdminData,
  error: getAllToursByAdminError,
  refetch: getAllToursByAdminRefetch,
} = useQuery(GET_ALL_TOURS_BY_ADMIN, {
  fetchPolicy: 'network-only',
  variables: { input: toursInquiry },
  notifyOnNetworkStatusChange: true,
  onCompleted: (data: T) => {
    setTours(data?.getAllToursByAdmin?.list);
    setToursTotal(data?.getAllToursByAdmin?.metaCounter[0]?.total ?? 0);
  },
});
	/** LIFECYCLES **/
	useEffect(() => {}, [toursInquiry]);

	/** HANDLERS **/
	const changePageHandler = async (event: unknown, newPage: number) => {
		toursInquiry.page = newPage + 1;
		setToursInquiry({ ...toursInquiry });
	};

	const changeRowsPerPageHandler = async (event: React.ChangeEvent<HTMLInputElement>) => {
		toursInquiry.limit = parseInt(event.target.value, 10);
		toursInquiry.page = 1;
		setToursInquiry({ ...toursInquiry });
	};

	const menuIconClickHandler = (e: any, index: number) => {
		const tempAnchor = anchorEl.slice();
		tempAnchor[index] = e.currentTarget;
		setAnchorEl(tempAnchor);
	};

	const menuIconCloseHandler = () => {
		setAnchorEl([]);
	};

	const tabChangeHandler = async (event: any, newValue: string) => {
		setValue(newValue);

		setToursInquiry({ ...toursInquiry, page: 1, sort: 'createdAt' });

		switch (newValue) {
			case 'ACTIVE':
				setToursInquiry({ ...toursInquiry, search: { tourStatus: TourStatus.ACTIVE } });
				break;
			case 'PAUSED':
				setToursInquiry({ ...toursInquiry, search: { tourStatus: TourStatus.PAUSED } });
				break;
			case 'DELETE':
				setToursInquiry({ ...toursInquiry, search: { tourStatus: TourStatus.DELETE } });
				break;
			default:
				delete toursInquiry?.search?.tourStatus;
				setToursInquiry({ ...toursInquiry });
				break;
		}
	};

	const removeTourHandler = async (id: string) => {
  try {
    if (await sweetConfirmAlert('Are you sure to remove?')) {
      await removeTourByAdmin({
        variables: {
          input: id,
        },
      });

      await getAllToursByAdminRefetch({ input: toursInquiry });
    }
    menuIconCloseHandler();
  } catch (err: any) {
    sweetErrorHandling(err).then();
  }
};
	const searchTypeHandler = async (newValue: string) => {
		try {
			setSearchType(newValue);

			if (newValue !== 'ALL') {
				setToursInquiry({
					...toursInquiry,
					page: 1,
					sort: 'createdAt',
					search: {
						...toursInquiry.search,
						tourDestinationList: [newValue as TourDestination],
					},
				});
			} else {
				delete toursInquiry?.search?.tourDestinationList;
				setToursInquiry({ ...toursInquiry });
			}
		} catch (err: any) {
			console.log('searchTypeHandler: ', err.message);
		}
	};

	const updateTourHandler = async (updateData: TourUpdate) => {
  try {
    console.log('+updateData: ', updateData);
    await updateTourByAdmin({
      variables: {
        input: updateData,
      },
    });

    menuIconCloseHandler();
    await getAllToursByAdminRefetch({ input: toursInquiry });
  } catch (err: any) {
    menuIconCloseHandler();
    sweetErrorHandling(err).then();
  }
};

	return (
		<Box component={'div'} className={'content'}>
			<Typography variant={'h2'} className={'tit'} sx={{ mb: '24px' }}>
				Tour List
			</Typography>
			<Box component={'div'} className={'table-wrap'}>
				<Box component={'div'} sx={{ width: '100%', typography: 'body1' }}>
					<TabContext value={value}>
						<Box component={'div'}>
							<List className={'tab-menu'}>
								<ListItem
									onClick={(e: any) => tabChangeHandler(e, 'ALL')}
									value="ALL"
									className={value === 'ALL' ? 'li on' : 'li'}
								>
									All
								</ListItem>
								<ListItem
									onClick={(e: any) => tabChangeHandler(e, 'ACTIVE')}
									value="ACTIVE"
									className={value === 'ACTIVE' ? 'li on' : 'li'}
								>
									Active
								</ListItem>
								<ListItem
									onClick={(e: any) => tabChangeHandler(e, 'PAUSED')}
									value="PAUSED"
									className={value === 'PAUSED' ? 'li on' : 'li'}
								>
									Paused
								</ListItem>
								<ListItem
									onClick={(e: any) => tabChangeHandler(e, 'DELETE')}
									value="DELETE"
									className={value === 'DELETE' ? 'li on' : 'li'}
								>
									Delete
								</ListItem>
							</List>
							<Divider />
							<Stack className={'search-area'} sx={{ m: '24px' }}>
								<Select sx={{ width: '160px', mr: '20px' }} value={searchType}>
									<MenuItem value={'ALL'} onClick={() => searchTypeHandler('ALL')}>
										ALL
									</MenuItem>
									{Object.values(TourDestination).map((location: string) => (
										<MenuItem value={location} onClick={() => searchTypeHandler(location)} key={location}>
											{location}
										</MenuItem>
									))}
								</Select>
							</Stack>
							<Divider />
						</Box>
						<TourPanelList
							tours={tours}
							anchorEl={anchorEl}
							menuIconClickHandler={menuIconClickHandler}
							menuIconCloseHandler={menuIconCloseHandler}
							updateTourHandler={updateTourHandler}
							removeTourHandler={removeTourHandler}
						/>

						<TablePagination
							rowsPerPageOptions={[10, 20, 40, 60]}
							component="div"
							count={toursTotal}
							rowsPerPage={toursInquiry?.limit}
							page={toursInquiry?.page - 1}
							onPageChange={changePageHandler}
							onRowsPerPageChange={changeRowsPerPageHandler}
						/>
					</TabContext>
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
