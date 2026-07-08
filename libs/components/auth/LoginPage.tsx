import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { logIn } from '../../auth';
import { userVar } from '../../../apollo/store';
import LoginForm from './LoginForm';

import { AuthFormErrors, AuthImagePanelContent, LoginFormValues } from '../../types/auth/auth';
import AuthImagePanel from './AuthImagePanel';

const LOGIN_PANEL_CONTENT: AuthImagePanelContent = {
	imageUrl: '/img/hero/login.jpg',
	title: 'Welcome back to Ventura',
	subtitle: 'Continue planning your next unforgettable journey with your saved tours and travel profile.',
	features: [
		{
			icon: 'itinerary',
			title: 'Travel plans in one place',
			subtitle: 'Pick up your saved tours and trip ideas without starting over.',
		},
		{
			icon: 'tours',
			title: 'Handpicked destinations',
			subtitle: 'Jump back into curated tours built for memorable journeys.',
		},
		{
			icon: 'booking',
			title: 'Faster secure booking',
			subtitle: 'Sign in once and continue booking with confidence.',
		},
	],
};

const LoginPage = () => {
	const router = useRouter();
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [errors, setErrors] = useState<AuthFormErrors>({});

	const handleSubmit = async (data: LoginFormValues) => {
		setErrors({});
		setIsSubmitting(true);

		try {
			await logIn(data.nick, data.password, data.rememberMe);
			const memberType = userVar().memberType;
			if (memberType === 'ADMIN') {
				await router.push('/_admin/users');
			} else if (memberType === 'GUIDE') {
				await router.push('/agent');
			} else {
				const referrer = router.query.referrer as string | undefined;
				const safePath = referrer && referrer.startsWith('/') && !referrer.startsWith('//') ? referrer : '/';
				await router.push(safePath);
			}
		} catch (error: any) {
			setErrors({ general: error?.message || 'Unable to log in.' });
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className="auth-layout">
			<AuthImagePanel content={LOGIN_PANEL_CONTENT} />

			<div className="auth-form-panel">
				<div className="auth-card">
					<div className="auth-logo-row">
						<span className="auth-logo-text">VENTURA</span>
					</div>

					<h1 className="auth-title">Login to your account</h1>
					<p className="auth-subtitle">Use your Ventura nickname and password to continue.</p>

					<LoginForm onSubmit={handleSubmit} isSubmitting={isSubmitting} errors={errors} />

					<div className="auth-switch-row">
						Don&apos;t have an account?{' '}
						<Link href="/signup" className="auth-switch-link">
							Sign up
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
};

export default LoginPage;
