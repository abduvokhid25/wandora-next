import React from 'react';
import { Box, Typography } from '@mui/material';
import GearSixIcon from '@mui/icons-material/SettingsOutlined';

const SettingsPage = () => {
	return (
		<Box className="adDashboard">
			<Box className="adHeader">
				<Box>
					<Typography className="adPageTitle">Settings</Typography>
					<Typography className="adPageSub">Manage platform configuration and preferences.</Typography>
				</Box>
			</Box>
			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					justifyContent: 'center',
					py: 10,
					gap: 2,
					color: '#94a3b8',
				}}
			>
				<GearSixIcon sx={{ fontSize: 56, color: '#cbd5e1' }} />
				<Typography sx={{ fontSize: 16, fontWeight: 600, color: '#64748b' }}>Settings coming soon</Typography>
				<Typography sx={{ fontSize: 13, color: '#94a3b8' }}>Platform configuration options will be available here.</Typography>
			</Box>
		</Box>
	);
};

export default SettingsPage;
