import React from 'react';
import type { NextPage } from 'next';
import withAdminLayout from '../../../libs/components/layout/LayoutAdmin';
import NotificationsPage from '../../../libs/components/admin/notifications/NotificationsPage';

const AdminNotifications: NextPage = (props: any) => <NotificationsPage />;

export default withAdminLayout(AdminNotifications);
