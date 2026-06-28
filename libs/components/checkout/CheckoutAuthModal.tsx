import React, { useEffect, useState } from 'react';
import { logIn, signUp } from '../../auth';
import { MemberType } from '../../enums/member.enum';
import styles from './styles/Checkout.module.scss';

interface CheckoutAuthModalProps {
	nick: string;
	open: boolean;
	onClose: () => void;
	onAuthenticated: () => void;
}

const CheckoutAuthModal = ({ nick, open, onClose, onAuthenticated }: CheckoutAuthModalProps) => {
	const [mode, setMode] = useState<'login' | 'register'>('login');
	const [password, setPassword] = useState('');
	const [phone, setPhone] = useState('');
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [errorMessage, setErrorMessage] = useState('');

	useEffect(() => {
		if (!open) return;
		setPassword('');
		setPhone('');
		setErrorMessage('');
	}, [open, mode]);

	if (!open) return null;

	const submitAuth = async () => {
		try {
			setIsSubmitting(true);
			setErrorMessage('');

			if (mode === 'login') {
				await logIn(nick, password);
			} else {
				await signUp(nick, password, phone, MemberType.USER);
			}

			onAuthenticated();
		} catch (error: any) {
			setErrorMessage(error?.message ?? 'Authentication failed');
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className={styles.authModalOverlay}>
			<div className={styles.authModal} role="dialog" aria-modal="true" aria-labelledby="checkout-auth-title">
				<button type="button" className={styles.authModalClose} onClick={onClose} aria-label="Close login modal">
					×
				</button>

				<h3 id="checkout-auth-title" className={styles.authModalTitle}>
					{mode === 'login' ? 'Login to continue' : 'Create account to continue'}
				</h3>
				<p className={styles.authModalSubtitle}>Your checkout details will stay exactly as you entered them.</p>

				<div className={styles.authModeSwitch}>
					<button type="button" className={mode === 'login' ? styles.active : ''} onClick={() => setMode('login')}>
						Login
					</button>
					<button type="button" className={mode === 'register' ? styles.active : ''} onClick={() => setMode('register')}>
						Register
					</button>
				</div>

				<div className={styles.fieldGroup}>
					<label className={styles.fieldLabel} htmlFor="checkout-auth-nick">
						Nickname
					</label>
					<input id="checkout-auth-nick" className={styles.textInput} type="text" value={nick} readOnly />
				</div>

				<div className={styles.fieldGroup}>
					<label className={styles.fieldLabel} htmlFor="checkout-auth-password">
						Password
					</label>
					<input
						id="checkout-auth-password"
						className={styles.textInput}
						type="password"
						value={password}
						onChange={(event) => setPassword(event.target.value)}
						onKeyDown={(event) => {
							if (event.key === 'Enter') submitAuth();
						}}
					/>
				</div>

				{mode === 'register' && (
					<div className={styles.fieldGroup}>
						<label className={styles.fieldLabel} htmlFor="checkout-auth-phone">
							Phone
						</label>
						<input
							id="checkout-auth-phone"
							className={styles.textInput}
							type="tel"
							value={phone}
							onChange={(event) => setPhone(event.target.value)}
							onKeyDown={(event) => {
								if (event.key === 'Enter') submitAuth();
							}}
						/>
					</div>
				)}

				{errorMessage && <p className={styles.authModalError}>{errorMessage}</p>}

				<button
					type="button"
					className={`${styles.btnPrimary} ${styles.fullWidthBtn}`}
					onClick={submitAuth}
					disabled={isSubmitting || !nick || !password || (mode === 'register' && !phone)}
				>
					{isSubmitting ? 'Please wait...' : mode === 'login' ? 'Login and continue' : 'Register and continue'}
				</button>
			</div>
		</div>
	);
};

export default CheckoutAuthModal;
