import React from 'react';
import type { NextPage } from 'next';
import withAdminLayout from '../../../libs/components/layout/LayoutAdmin';
import AnalyticsPage from '../../../libs/components/admin/analytics/AnalyticsPage';

const AdminAnalytics: NextPage = (props: any) => <AnalyticsPage />;

export default withAdminLayout(AdminAnalytics);
