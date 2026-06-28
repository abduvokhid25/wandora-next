import React, { useState } from 'react';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import { AuthFormErrors, LoginFormValues } from '../../types/auth/auth';

interface LoginFormProps {
	onSubmit: (data: LoginFormValues) => void;
	isSubmitting?: boolean;
	errors?: AuthFormErrors;
}

const INITIAL_DATA: LoginFormValues = {
	nick: '',
	password: '',
	rememberMe: false,
};

const LoginForm = ({ onSubmit, isSubmitting = false, errors = {} }: LoginFormProps) => {
	const [formData, setFormData] = useState<LoginFormValues>(INITIAL_DATA);
	const [showPassword, setShowPassword] = useState(false);

	const updateField = <K extends keyof LoginFormValues>(field: K, value: LoginFormValues[K]) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
	};

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		onSubmit(formData);
	};

	const canSubmit = formData.nick.trim() !== '' && formData.password !== '';

	return (
		<form onSubmit={handleSubmit}>
			{errors.general && (
				<div className="auth-general-error">
					<ErrorOutlineRoundedIcon fontSize="small" />
					<span>{errors.general}</span>
				</div>
			)}

			<div className="auth-field-group">
				<label className="auth-field-label" htmlFor="login-nick">
					Nickname
				</label>
				<div className="auth-input-with-icon">
					<PersonOutlineRoundedIcon fontSize="small" />
					<input
						id="login-nick"
						className={`auth-text-input${errors.nick ? ' has-error' : ''}`}
						type="text"
						placeholder="Enter your nickname"
						value={formData.nick}
						onChange={(event) => updateField('nick', event.target.value)}
						autoComplete="username"
					/>
				</div>
				{errors.nick && <div className="auth-field-error">{errors.nick}</div>}
			</div>

			<div className="auth-field-group">
				<label className="auth-field-label" htmlFor="login-password">
					Password
				</label>
				<div className="auth-input-with-icon">
					<LockOutlinedIcon fontSize="small" />
					<input
						id="login-password"
						className={`auth-text-input${errors.password ? ' has-error' : ''}`}
						type={showPassword ? 'text' : 'password'}
						placeholder="Enter your password"
						value={formData.password}
						onChange={(event) => updateField('password', event.target.value)}
						autoComplete="current-password"
					/>
					<button
						type="button"
						className="auth-password-toggle"
						onClick={() => setShowPassword((prev) => !prev)}
						aria-label={showPassword ? 'Hide password' : 'Show password'}
					>
						{showPassword ? <VisibilityOffOutlinedIcon fontSize="small" /> : <VisibilityOutlinedIcon fontSize="small" />}
					</button>
				</div>
				{errors.password && <div className="auth-field-error">{errors.password}</div>}
			</div>

			<div className="auth-options-row">
				<label className="auth-checkbox-row">
					<span
						role="checkbox"
						aria-checked={formData.rememberMe}
						tabIndex={0}
						className={`auth-checkbox${formData.rememberMe ? ' checked' : ''}`}
						onClick={() => updateField('rememberMe', !formData.rememberMe)}
						onKeyDown={(event) => {
							if (event.key === 'Enter' || event.key === ' ') {
								event.preventDefault();
								updateField('rememberMe', !formData.rememberMe);
							}
						}}
					>
						{formData.rememberMe && <CheckRoundedIcon fontSize="inherit" />}
					</span>
					Remember me
				</label>
			</div>

			<button type="submit" className="auth-submit-btn" disabled={!canSubmit || isSubmitting}>
				{isSubmitting ? 'Logging in...' : 'Log in'}
			</button>
		</form>
	);
};

export default LoginForm;
