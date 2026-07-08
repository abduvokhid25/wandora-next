import React from 'react';
import type { NextPage } from 'next';
import withAdminLayout from '../../libs/components/layout/LayoutAdmin';
import AdminDashboardPage from '../../libs/components/admin/dashboard/AdminDashboardPage';

const AdminHome: NextPage = (props: any) => <AdminDashboardPage />;

export default withAdminLayout(AdminHome);
