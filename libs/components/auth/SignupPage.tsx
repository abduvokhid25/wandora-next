import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { signUp } from '../../auth';
import { sweetMixinErrorAlert } from '../../sweetAlert';

import SignupForm from './SignupForm';
import { AuthFormErrors, AuthImagePanelContent, SignupFormValues } from '../../types/auth/auth';
import AuthImagePanel from './AuthImagePanel';

const buildSignupPhone = ({ countryCode, phone }: SignupFormValues) => {
	const digits = phone.replace(/\D/g, '');
	if (!digits) return '';

	const formattedLocalNumber =
		countryCode === '+82'
			? phone.replace(/^0/, '').replace(/^010-/, '10-')
			: phone.trim();

	return `${countryCode} ${formattedLocalNumber}`.trim();
};

const SIGNUP_PANEL_CONTENT: AuthImagePanelContent = {
	imageUrl: '/img/hero/login.jpg',
	title: 'Start your journey with Ventura',
	subtitle: 'Create your account to save tours, plan smarter, and book your next adventure faster.',
	features: [
		{
			icon: 'itinerary',
			title: 'Personalized planning',
			subtitle: 'Keep your travel preferences and plans ready for every trip.',
		},
		{
			icon: 'tours',
			title: 'Save and organize tours',
			subtitle: 'Build your shortlist of dream destinations and guides.',
		},
		{
			icon: 'booking',
			title: 'Trusted booking flow',
			subtitle: 'Create an account once and reuse it across Ventura booking steps.',
		},
	],
};

const SignupPage = () => {
	const router = useRouter();
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [errors, setErrors] = useState<AuthFormErrors>({});

	const handleSubmit = async (data: SignupFormValues) => {
		const fullPhone = buildSignupPhone(data);

		if (!fullPhone) {
			setErrors({ phone: 'Please enter your phone number.' });
			return;
		}

		if (data.password !== data.confirmPassword) {
			setErrors({ confirmPassword: 'Passwords do not match.' });
			return;
		}

		setErrors({});
		setIsSubmitting(true);

		try {
			await signUp(data.nick, data.password, fullPhone, data.type);
			await router.push(`${router.query.referrer ?? '/'}`);
		} catch (error: any) {
			const generalMessage = error?.message === 'Login Err' ? 'Unable to create the account. Please try different credentials.' : error?.message || 'Unable to create the account.';
			setErrors({ general: generalMessage });
			await sweetMixinErrorAlert(generalMessage);
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className="auth-layout">
			<AuthImagePanel content={SIGNUP_PANEL_CONTENT} />

			<div className="auth-form-panel">
				<div className="auth-card">
					<div className="auth-logo-row">
						<span className="auth-logo-text">VENTURA</span>
					</div>

					<h1 className="auth-title">Create your account</h1>
					<p className="auth-subtitle">Join Ventura to save tours, book faster, and manage trips in one place.</p>

					<SignupForm onSubmit={handleSubmit} isSubmitting={isSubmitting} errors={errors} />

					<div className="auth-switch-row">
						Already have an account?{' '}
						<Link href="/login" className="auth-switch-link">
							Login
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
};

export default SignupPage;
