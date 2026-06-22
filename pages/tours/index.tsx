import React, { ChangeEvent, MouseEvent, useEffect, useState } from 'react';
import { NextPage } from 'next';
import { Stack } from '@mui/material';
import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useMutation, useQuery } from '@apollo/client';
import withLayoutBasic from '../../libs/components/layout/LayoutBasic';
import ToursHero from '../../libs/components/tour/ToursHero';
import ToursFilterSidebar from '../../libs/components/tour/ToursFilterSidebar';
import ToursSortBar from '../../libs/components/tour/ToursSortBar';
import ToursGrid from '../../libs/components/tour/ToursGrid';
import { ToursInquiry } from '../../libs/types/tour/tour.input';
import { Tour } from '../../libs/types/tour/tour';
import { Direction, Message } from '../../libs/enums/common.enum';
import { T } from '../../libs/types/common';
import { GET_TOURS } from '../../apollo/user/query';
import { LIKE_TARGET_TOUR } from '../../apollo/user/mutation';
import { sweetMixinErrorAlert, sweetTopSmallSuccessAlert } from '../../libs/sweetAlert';

export const getStaticProps = async ({ locale }: any) => ({
	props: {
		...(await serverSideTranslations(locale, ['common'])),
	},
});

const sanitizeToursInquiry = (input: ToursInquiry): ToursInquiry => ({
	...input,
	search: {
		...(input?.search?.destinationList && { destinationList: input.search.destinationList }),
		...(input?.search?.typeList && { typeList: input.search.typeList }),
		...(input?.search?.pricesRange && { pricesRange: input.search.pricesRange }),
		...(input?.search?.periodsRange && { periodsRange: input.search.periodsRange }),
		...(input?.search?.guestsRange && { guestsRange: input.search.guestsRange }),
		...(input?.search?.durationsRange && { durationsRange: input.search.durationsRange }),
		...(input?.search?.ratingsRange && { ratingsRange: input.search.ratingsRange }),
		...(input?.search?.text && { text: input.search.text }),
	},
});

const TourList: NextPage = ({ initialInput }: any) => {
	const router = useRouter();
	const [searchFilter, setSearchFilter] = useState<ToursInquiry>(
		router?.query?.input ? JSON.parse(router?.query?.input as string) : initialInput,
	);
	const [tours, setTours] = useState<Tour[]>([]);
	const [total, setTotal] = useState<number>(0);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
	const [sortingOpen, setSortingOpen] = useState(false);
	const [filterSortName, setFilterSortName] = useState('Newest');
	const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

	/** APOLLO REQUESTS **/
	const [likeTargetTour] = useMutation(LIKE_TARGET_TOUR);

	const { refetch: getToursRefetch } = useQuery(GET_TOURS, {
		fetchPolicy: 'network-only',
		variables: { input: sanitizeToursInquiry(searchFilter) },
		notifyOnNetworkStatusChange: true,
		onCompleted: (data: T) => {
			setTours(data?.getTours?.list || []);
			setTotal(data?.getTours?.metaCounter?.[0]?.total || 0);
		},
	});

	/** LIFECYCLES **/
	useEffect(() => {
		if (router.query.input) {
			const inputObj = JSON.parse(router?.query?.input as string);
			setSearchFilter(inputObj);
			setCurrentPage(inputObj.page === undefined ? 1 : inputObj.page);
			return;
		}

		setCurrentPage(initialInput.page === undefined ? 1 : initialInput.page);
	}, [router, initialInput.page]);

	/** HANDLERS **/
	const pushSearchFilter = async (nextFilter: ToursInquiry) => {
		setSearchFilter(nextFilter);
		await router.push(`/tours?input=${JSON.stringify(nextFilter)}`, `/tours?input=${JSON.stringify(nextFilter)}`, {
			scroll: false,
		});
	};

	const handlePaginationChange = async (event: ChangeEvent<unknown>, value: number) => {
		const nextFilter = { ...searchFilter, page: value };
		await pushSearchFilter(nextFilter);
		setCurrentPage(value);
	};

	const searchToursHandler = async (value: string) => {
		const nextSearch = { ...searchFilter.search };
		if (value) nextSearch.text = value;
		else delete nextSearch.text;
		await pushSearchFilter({ ...searchFilter, page: 1, search: nextSearch });
	};

	const likeTourHandler = async (user: T, id: string) => {
		try {
			if (!id) return;
			if (!user._id) throw new Error(Message.SOMETHING_WENT_WRONG);

			await likeTargetTour({
				variables: { input: id },
			});
			await getToursRefetch({ input: sanitizeToursInquiry(searchFilter) });
			await sweetTopSmallSuccessAlert('success', 800);
		} catch (error: any) {
			console.log('ERROR LikeTourHandler:', error.message);
			sweetMixinErrorAlert(error.message).then();
		}
	};

	const sortingClickHandler = (e: MouseEvent<HTMLElement>) => {
		setAnchorEl(e.currentTarget);
		setSortingOpen(true);
	};

	const sortingCloseHandler = () => {
		setSortingOpen(false);
		setAnchorEl(null);
	};

	const sortingHandler = (e: React.MouseEvent<HTMLLIElement>) => {
		switch (e.currentTarget.id) {
			case 'popular':
				setSearchFilter({ ...searchFilter, sort: 'tourViews', direction: Direction.DESC });
				setFilterSortName('Most Popular');
				break;
			case 'lowest':
				setSearchFilter({ ...searchFilter, sort: 'tourPrice', direction: Direction.ASC });
				setFilterSortName('Price Low to High');
				break;
			case 'rating':
				setSearchFilter({ ...searchFilter, sort: 'tourRank', direction: Direction.DESC });
				setFilterSortName('Rating');
				break;
			case 'newest':
				setSearchFilter({ ...searchFilter, sort: 'createdAt', direction: Direction.DESC });
				setFilterSortName('Newest');
				break;
		}
		setSortingOpen(false);
		setAnchorEl(null);
	};

	return (
		<div id="tour-list-page">
			<ToursHero searchText={searchFilter?.search?.text} onSearch={searchToursHandler} />

			<Stack className="container tours-catalog">
				<ToursFilterSidebar
					searchFilter={searchFilter}
					setSearchFilter={setSearchFilter}
					initialInput={initialInput}
					isMobileOpen={mobileFiltersOpen}
					onCloseMobile={() => setMobileFiltersOpen(false)}
				/>

				<main className="tours-catalog__main">
					<ToursSortBar
						total={total}
						sortName={filterSortName}
						anchorEl={anchorEl}
						sortingOpen={sortingOpen}
						onSortClick={sortingClickHandler}
						onSortClose={sortingCloseHandler}
						onSortSelect={sortingHandler}
						onOpenMobileFilters={() => setMobileFiltersOpen(true)}
					/>
					<ToursGrid
						tours={tours}
						total={total}
						currentPage={currentPage}
						limit={searchFilter.limit}
						onPageChange={handlePaginationChange}
						likeTourHandler={likeTourHandler}
					/>
				</main>
			</Stack>
		</div>
	);
};

TourList.defaultProps = {
	initialInput: {
		page: 1,
		limit: 9,
		sort: 'createdAt',
		direction: 'DESC',
		search: {
			pricesRange: {
				start: 0,
				end: 2000000,
			},
		},
	},
};

export default withLayoutBasic(TourList);
