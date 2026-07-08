import React from 'react';
import type { NextPage } from 'next';
import withAdminLayout from '../../../libs/components/layout/LayoutAdmin';
import EventsPage from '../../../libs/components/admin/events/EventsPage';

const AdminEvents: NextPage = (props: any) => <EventsPage />;

export default withAdminLayout(AdminEvents);
