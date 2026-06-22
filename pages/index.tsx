import { NextPage } from 'next';
import useDeviceDetect from '../libs/hooks/useDeviceDetect';
import withLayoutMain from '../libs/components/layout/LayoutHome';
import CommunityBoards from '../libs/components/homepage/CommunityBoards';
import TravelExperience from '../libs/components/homepage/TravelExperience';
import TopAgents from '../libs/components/homepage/TopAgents';
import Events from '../libs/components/homepage/Events';
import PopularTours from '../libs/components/homepage/PopularTour';
import TopDestinations from '../libs/components/homepage/TopDestinations';
import TravelPlanner from '../libs/components/homepage/TravelPlanner';
import Testimonials from '../libs/components/homepage/Testimonials';
import { Stack } from '@mui/material';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import HeroSection from '../libs/components/homepage/HeroSection';

export const getStaticProps = async ({ locale }: any) => ({
	props: {
		...(await serverSideTranslations(locale, ['common'])),
	},
});

const Home: NextPage = () => {
	const device = useDeviceDetect();

	if (device === 'mobile') {
		return (
			<Stack className={'home-page'}>
				<HeroSection /> 
				<TravelExperience />
				<TopDestinations />
				<PopularTours />
				<TravelPlanner />
				<TopAgents />
				<Testimonials />
			</Stack>
		);
	} else {
		return (
			<Stack className={'home-page'}>
				<HeroSection /> 
				<TravelExperience />
				<TopDestinations />
				<PopularTours />
				<TravelPlanner />
				<TopAgents />
				<Events />
				<Testimonials />
				<CommunityBoards />
			</Stack>
		);
	}
};

export default withLayoutMain(Home);
