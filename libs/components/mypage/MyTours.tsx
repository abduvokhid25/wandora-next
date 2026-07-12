import React, { useState } from 'react';
import { NextPage } from 'next';
import { Pagination, Stack, Typography } from '@mui/material';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import { TourCard } from './TourCard';
import { useMutation, useQuery, useReactiveVar } from '@apollo/client';
import { Tour } from '../../types/tour/tour';
import { AgentToursInquiry } from '../../types/tour/tour.input';
import { T } from '../../types/common';
import { TourStatus } from '../../enums/tour.enum';
import { MemberType } from '../../enums/member.enum';
import { userVar } from '../../../apollo/store';
import { useRouter } from 'next/router';
import { sweetConfirmAlert, sweetErrorHandling } from '../../sweetAlert';
import { GET_AGENT_TOURS } from '../../../apollo/user/query';
import { UPDATE_TOUR } from '../../../apollo/user/mutation';

const MyTours: NextPage = ({ initialInput, ...props }: any) => {
	const device = useDeviceDetect();
	const [searchFilter, setSearchFilter] = useState<AgentToursInquiry>(initialInput);
	const [guideTours, setGuideTours] = useState<Tour[]>([]);
	const [total, setTotal] = useState<number>(0);
	const user = useReactiveVar(userVar);
	const router = useRouter();

	/** APOLLO REQUESTS **/

	const [updateTour] = useMutation(UPDATE_TOUR);

const {
  loading: getGuideToursLoading,
  data: getGuideToursData,
  error: getGuideToursError,
  refetch: getGuideToursRefetch,
} = useQuery(GET_AGENT_TOURS, {
  fetchPolicy: 'network-only',
  variables: { input: searchFilter },
  notifyOnNetworkStatusChange: true,
  onCompleted: (data: T) => {
    setGuideTours(data?.getAgentTours?.list ?? []);
    setTotal(data?.getAgentTours?.metaCounter[0]?.total ?? 0);
  },
});

	/** HANDLERS **/
	const paginationHandler = (e: T, value: number) => {
		setSearchFilter({ ...searchFilter, page: value });
	};

	const changeStatusHandler = (value: TourStatus) => {
		setSearchFilter({ ...searchFilter, search: { tourStatus: value } });
	};

	const deleteTourHandler = async (id: string) => {
  try {
    if (await sweetConfirmAlert('are you sure to delete this tour?')) {
      await updateTour({
        variables: {
          input: {
            _id: id,
            tourStatus: 'DELETE',
          },
        },
      });

      await getGuideToursRefetch({ input: searchFilter });
    }
  } catch (err: any) {
    await sweetErrorHandling(err);
  }
};

	const updateTourHandler = async (status: string, id: string) => {
  try {
    if (await sweetConfirmAlert(`are you sure change to ${status} status?`)) {
      await updateTour({
        variables: {
          input: {
            _id: id,
            tourStatus: status,
          },
        },
      });
      await getGuideToursRefetch({ input: searchFilter });
    }
  } catch (err: any) {
    await sweetErrorHandling(err);
  }
};

if (user?.memberType !== MemberType.GUIDE) {
  router.back();
}

	if (device === 'mobile') {
		return <div>NESTAR TOURS MOBILE</div>;
	} else {
		return (
			<div id="my-tour-page">
				<Stack className="main-title-box">
					<Stack className="right-box">
						<Typography className="main-title">My Tours</Typography>
						<Typography className="sub-title">We are glad to see you again!</Typography>
					</Stack>
				</Stack>
				<Stack className="tour-list-box">
					<Stack className="tab-name-box">
						<Typography
							onClick={() => changeStatusHandler(TourStatus.ACTIVE)}
							className={searchFilter.search.tourStatus === 'ACTIVE' ? 'active-tab-name' : 'tab-name'}
						>
							On Sale
						</Typography>
						<Typography
							onClick={() => changeStatusHandler(TourStatus.PAUSED)}
							className={searchFilter.search.tourStatus === 'PAUSED' ? 'active-tab-name' : 'tab-name'}
						>
							On Paused
						</Typography>
					</Stack>
					<Stack className="list-box">
						<Stack className="listing-title-box">
							<Typography className="title-text">Listing title</Typography>
							<Typography className="title-text">Date Published</Typography>
							<Typography className="title-text">Status</Typography>
							<Typography className="title-text">View</Typography>
						    {searchFilter.search.tourStatus === 'ACTIVE' && <Typography className="title-text">Action</Typography>}
						</Stack>

						{guideTours?.length === 0 ? (
							<div className={'no-data'}>
								<img src="/img/icons/icoAlert.svg" alt="" />
								<p>No Tour found!</p>
							</div>
						) : (
							guideTours.map((tour: Tour) => {
								return (
									<TourCard
										tour={tour}
										deleteTourHandler={deleteTourHandler}
										updateTourHandler={updateTourHandler}
									/>
								);
							})
						)}

						{guideTours.length !== 0 && (
							<Stack className="pagination-config">
								<Stack className="pagination-box">
									<Pagination
										count={Math.ceil(total / searchFilter.limit)}
										page={searchFilter.page}
										shape="circular"
										color="primary"
										onChange={paginationHandler}
									/>
								</Stack>
								<Stack className="total-result">
									<Typography>{total} tour available</Typography>
								</Stack>
							</Stack>
						)}
					</Stack>
				</Stack>
			</div>
		);
	}
};

MyTours.defaultProps = {
	initialInput: {
		page: 1,
		limit: 5,
		sort: 'createdAt',
		search: {
			tourStatus: 'ACTIVE',
		},
	},
};

export default MyTours;
