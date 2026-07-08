import React from 'react';
import type { NextPage } from 'next';
import withAdminLayout from '../../../libs/components/layout/LayoutAdmin';
import DestinationsPage from '../../../libs/components/admin/destinations/DestinationsPage';

const AdminDestinations: NextPage = (props: any) => <DestinationsPage />;

export default withAdminLayout(AdminDestinations);
