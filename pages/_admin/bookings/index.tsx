import React from 'react';
import type { NextPage } from 'next';
import withAdminLayout from '../../../libs/components/layout/LayoutAdmin';
import BookingsPage from '../../../libs/components/admin/bookings/BookingsPage';

const AdminBookings: NextPage = (props: any) => <BookingsPage />;

export default withAdminLayout(AdminBookings);
