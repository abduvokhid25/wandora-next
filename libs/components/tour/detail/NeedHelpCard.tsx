import React from 'react';
import { Button } from '@mui/material';
import HeadsetMicOutlinedIcon from '@mui/icons-material/HeadsetMicOutlined';

const NeedHelpCard = () => {
	return (
		<aside className="tour-side-card tour-help-card">
			<HeadsetMicOutlinedIcon />
			<div>
				<h3>Need help?</h3>
				<p>Our travel experts are here to help you.</p>
				<Button>Contact Us</Button>
			</div>
		</aside>
	);
};

export default NeedHelpCard;
