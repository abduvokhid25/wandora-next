import React from 'react';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded';
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded';
import { AuthFeatureItem, AuthImagePanelContent } from '../../types/auth/auth';

const FEATURE_ICON_MAP: Record<AuthFeatureItem['icon'], React.ElementType> = {
	itinerary: AutoAwesomeRoundedIcon,
	tours: LocationOnRoundedIcon,
	booking: ShieldRoundedIcon,
};

interface AuthImagePanelProps {
	content: AuthImagePanelContent;
}

const AuthImagePanel = ({ content }: AuthImagePanelProps) => {
	return (
		<div className="auth-image-panel" style={{ backgroundImage: `url(${content.imageUrl})` }}>
			<div className="auth-image-panel__overlay" />

			<div className="auth-image-panel__content">
				<h2 className="auth-image-panel__title">{content.title}</h2>
				<p className="auth-image-panel__subtitle">{content.subtitle}</p>

				<div className="auth-feature-list">
					{content.features.map((feature) => {
						const Icon = FEATURE_ICON_MAP[feature.icon];

						return (
							<div className="auth-feature-item" key={feature.title}>
								<span className="auth-feature-item__icon">
									<Icon fontSize="small" />
								</span>
								<div className="auth-feature-item__text">
									<p className="auth-feature-item__title">{feature.title}</p>
									<p className="auth-feature-item__subtitle">{feature.subtitle}</p>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</div>
	);
};

export default AuthImagePanel;
