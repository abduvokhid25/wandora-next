import React, { useState } from 'react';
import { Stack, Box } from '@mui/material';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import WestIcon from '@mui/icons-material/West';
import EastIcon from '@mui/icons-material/East';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper';
import { Tour } from '../../types/tour/tour';
import { ToursInquiry } from '../../types/tour/tour.input';
import { GET_TOURS } from '../../../apollo/user/query';
import { useMutation, useQuery } from '@apollo/client';
import { T } from '../../types/common';
import { LIKE_TARGET_TOUR } from '../../../apollo/user/mutation';
import { sweetMixinErrorAlert, sweetTopSmallSuccessAlert } from '../../sweetAlert';
import { Message } from '../../enums/common.enum';
import PopularTourCard from './PopularTourCard';


interface PopularToursProps {
	initialInput: ToursInquiry;
}

const PopularTours = (props: PopularToursProps) => {
	const { initialInput } = props;
	const device = useDeviceDetect();
	const [popularTours, setPopularTours] = useState<Tour[]>([]);

	/** APOLLO REQUESTS **/
	const [likeTargetTour] = useMutation(LIKE_TARGET_TOUR);
	const {
		loading: getToursLoading,
		data: getToursData,
		error: getToursError,
		refetch: getToursRefetch,
	} = useQuery(GET_TOURS, {
		fetchPolicy: 'cache-and-network',
		variables: { input: initialInput },
		notifyOnNetworkStatusChange: true,
		onCompleted: (data: T) => {
			setPopularTours(data?.getTours?.list);
		},
	});

	/** HANDLERS **/

	const likeTourHandler = async (user: T, id: string) => {
		try {
			if (!id) return;
			if (!user._id) throw new Error(Message.SOMETHING_WENT_WRONG);

			await likeTargetTour({
				variables: { input: id },
			});
			await getToursRefetch({input: initialInput})
			await sweetTopSmallSuccessAlert("success", 800);
		} catch (error: any) {
			console.log('ERROR LikeTourHandler:', error.message);
			sweetMixinErrorAlert(error.message).then();
		}
	};

	if (popularTours) console.log('trendTours:', popularTours);
	if (!popularTours) return null;

	if (device === 'mobile') {
		return (
			<Stack className={'trend-tours'}>
				<Stack className={'container'}>
					<Stack className={'info-box'}>
						<span>Popular Tours</span>
					</Stack>
					<Stack className={'card-box'}>
						{popularTours.length === 0 ? (
							<Box component={'div'} className={'empty-list'}>
								Trends Empty
							</Box>
						) : (
							<Swiper
								className={'trend-tour-swiper'}
								slidesPerView={'auto'}
								centeredSlides={true}
								spaceBetween={15}
								modules={[Autoplay]}
							>
								{popularTours.map((tour: Tour) => {
									return (
										<SwiperSlide key={tour._id} className={'trend-tour-slide'}>
											<PopularTourCard tour={tour} likeTourHandler={likeTourHandler} />
										</SwiperSlide>
									);
								})}
							</Swiper>
						)}
					</Stack>
				</Stack>
			</Stack>
		);
	} else {
		return (
			<Stack className={'trend-tours'}>
				<Stack className={'container'}>
					<Stack className={'info-box'}>
						<Box component={'div'} className={'left'}>
							<span>Popular Tours</span>
							<p>Best-selling journeys curated from traveler favorites</p>
						</Box>
						<Box component={'div'} className={'right'}>
							<div className={'pagination-box'}>
								<WestIcon className={'swiper-trend-prev'} />
								<div className={'swiper-trend-pagination'}></div>
								<EastIcon className={'swiper-trend-next'} />
							</div>
						</Box>
					</Stack>
					<Stack className={'card-box'}>
						{popularTours.length === 0 ? (
							<Box component={'div'} className={'empty-list'}>
								Trends Empty
							</Box>
						) : (
							<Swiper
								className={'trend-tour-swiper'}
								direction={'horizontal'}
								slidesPerView={'auto'}
								spaceBetween={24}
								modules={[Autoplay, Navigation, Pagination]}
								navigation={{
									nextEl: '.swiper-trend-next',
									prevEl: '.swiper-trend-prev',
								}}
								pagination={{
									el: '.swiper-trend-pagination',
								}}
							>
								{popularTours.map((tour: Tour) => {
									return (
										<SwiperSlide key={tour._id} className={'trend-tour-slide'}>
											<PopularTourCard tour={tour} likeTourHandler={likeTourHandler} />
										</SwiperSlide>
									);
								})}
							</Swiper>
						)}
					</Stack>
				</Stack>
			</Stack>
		);
	}
};

PopularTours.defaultProps = {
	initialInput: {
		page: 1,
		limit: 8,
		sort: 'tourLikes',
		direction: 'DESC',
		search: {},
	},
};

export default PopularTours;
