import React from 'react';
import type { NextPage } from 'next';
import withAdminLayout from '../../../libs/components/layout/LayoutAdmin';
import ReviewsPage from '../../../libs/components/admin/reviews/ReviewsPage';

const AdminReviews: NextPage = (props: any) => <ReviewsPage />;

export default withAdminLayout(AdminReviews);
