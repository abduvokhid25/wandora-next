import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
import HeroNavbar from './HeroNavbar';
import DestinationCard from './DestinationCard';
import SearchPanel from './SearchPanel';

const heroImage = '/img/hero/ChatGPT Image Jun 13, 2026, 07_46_44 PM.png';

const HeroSection = () => {
	return (
		<section className="hero ventura-hero">
			<div className="ventura-hero__visual" style={{ backgroundImage: `url("${heroImage}")` }}>
				<div className="ventura-hero__overlay" aria-hidden="true" />
				<HeroNavbar />

				<div className="ventura-hero__container">
					<motion.div
						className="ventura-hero__content"
						initial={{ opacity: 0, y: 34 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
					>
						<div className="ventura-hero__location">
							<LocationOnRoundedIcon />
							<span>Maldives</span>
							<i />
							<span>Indian Ocean</span>
						</div>

						<h1 className="ventura-hero__title">
							Discover the world
							<span>your way</span>
						</h1>

						<p className="ventura-hero__description">
							Handpicked destinations, unforgettable experiences, and journeys made for you.
						</p>

						<div className="ventura-hero__actions">
							<button type="button" className="ventura-hero__primary">
								<span>Start Matching</span>
								<AutoAwesomeRoundedIcon />
							</button>

							<Link href="/account/join" className="ventura-hero__video">
								<span className="ventura-hero__play">
									<PersonOutlineRoundedIcon />
								</span>
								<span>Sign In</span>
							</Link>
						</div>
					</motion.div>

					<DestinationCard />
				</div>
			</div>

			<div className="ventura-hero__lower">
				<SearchPanel />
			</div>
		</section>
	);
};

export default HeroSection;
