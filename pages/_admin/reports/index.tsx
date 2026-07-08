import React from 'react';
import type { NextPage } from 'next';
import withAdminLayout from '../../../libs/components/layout/LayoutAdmin';
import ReportsPage from '../../../libs/components/admin/reports/ReportsPage';

const AdminReports: NextPage = (props: any) => <ReportsPage />;

export default withAdminLayout(AdminReports);
