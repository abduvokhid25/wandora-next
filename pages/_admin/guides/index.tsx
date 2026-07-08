import React from 'react';
import type { NextPage } from 'next';
import withAdminLayout from '../../../libs/components/layout/LayoutAdmin';
import GuidesPage from '../../../libs/components/admin/guides/GuidesPage';

const AdminGuides: NextPage = (props: any) => <GuidesPage />;

export default withAdminLayout(AdminGuides);
