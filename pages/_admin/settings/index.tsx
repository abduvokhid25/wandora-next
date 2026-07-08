import React from 'react';
import type { NextPage } from 'next';
import withAdminLayout from '../../../libs/components/layout/LayoutAdmin';
import SettingsPage from '../../../libs/components/admin/settings/SettingsPage';

const AdminSettings: NextPage = (props: any) => <SettingsPage />;

export default withAdminLayout(AdminSettings);
