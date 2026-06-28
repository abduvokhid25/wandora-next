import React, { useState } from 'react';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import { MemberType } from '../../enums/member.enum';
import { AuthFormErrors, SignupFormValues } from '../../types/auth/auth';

interface SignupFormProps {
	onSubmit: (data: SignupFormValues) => void;
	isSubmitting?: boolean;
	errors?: AuthFormErrors;
}

const INITIAL_DATA: SignupFormValues = {
	nick: '',
	countryCode: '+82',
	phone: '',
	password: '',
	confirmPassword: '',
	type: MemberType.USER,
};

const PHONE_COUNTRY_OPTIONS = [
	{ value: '+82', label: 'KR +82', placeholder: '010-1234-5678' },
	{ value: '+998', label: 'UZ +998', placeholder: '90 123 45 67' },
	{ value: '+1', label: 'US +1', placeholder: '201 555 0123' },
	{ value: '+81', label: 'JP +81', placeholder: '90 1234 5678' },
];

const formatKoreanPhone = (value: string) => {
	const digits = value.replace(/\D/g, '').slice(0, 11);

	if (digits.length <= 3) return digits;
	if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
	return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
};

const formatPhoneByCountry = (countryCode: string, value: string) => {
	if (countryCode === '+82') {
		return formatKoreanPhone(value);
	}

	return value.replace(/[^\d\s-]/g, '').slice(0, 20);
};

const SignupForm = ({ onSubmit, isSubmitting = false, errors = {} }: SignupFormProps) => {
	const [formData, setFormData] = useState<SignupFormValues>(INITIAL_DATA);
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);

	const updateField = <K extends keyof SignupFormValues>(field: K, value: SignupFormValues[K]) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
	};

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		onSubmit(formData);
	};

	const canSubmit =
		formData.nick.trim() !== '' &&
		formData.phone.trim() !== '' &&
		formData.password !== '' &&
		formData.confirmPassword !== '';

	return (
		<form onSubmit={handleSubmit}>
			{errors.general && (
				<div className="auth-general-error">
					<ErrorOutlineRoundedIcon fontSize="small" />
					<span>{errors.general}</span>
				</div>
			)}

			<div className="auth-field-group">
				<label className="auth-field-label" htmlFor="signup-nick">
					Nickname
				</label>
				<div className="auth-input-with-icon">
					<PersonOutlineRoundedIcon fontSize="small" />
					<input
						id="signup-nick"
						className={`auth-text-input${errors.nick ? ' has-error' : ''}`}
						type="text"
						placeholder="Choose a nickname"
						value={formData.nick}
						onChange={(event) => updateField('nick', event.target.value)}
						autoComplete="username"
					/>
				</div>
				{errors.nick && <div className="auth-field-error">{errors.nick}</div>}
			</div>

			<div className="auth-field-group">
				<label className="auth-field-label" htmlFor="signup-phone">
					Phone number
				</label>
				<div className="auth-phone-input-row">
					<select
						id="signup-country-code"
						className="auth-country-code"
						value={formData.countryCode}
						onChange={(event) => {
							const nextCountryCode = event.target.value;
							setFormData((prev) => ({
								...prev,
								countryCode: nextCountryCode,
								phone: formatPhoneByCountry(nextCountryCode, prev.phone),
							}));
						}}
						aria-label="Select country code"
					>
						{PHONE_COUNTRY_OPTIONS.map((option) => (
							<option key={option.value} value={option.value}>
								{option.label}
							</option>
						))}
					</select>
					<div className="auth-input-with-icon">
						<PhoneOutlinedIcon fontSize="small" />
						<input
							id="signup-phone"
							className={`auth-text-input${errors.phone ? ' has-error' : ''}`}
							type="tel"
							placeholder={PHONE_COUNTRY_OPTIONS.find((option) => option.value === formData.countryCode)?.placeholder || 'Enter your phone number'}
							value={formData.phone}
							onChange={(event) => updateField('phone', formatPhoneByCountry(formData.countryCode, event.target.value))}
							autoComplete="tel"
						/>
					</div>
				</div>
				{errors.phone && <div className="auth-field-error">{errors.phone}</div>}
			</div>

			<div className="auth-field-group">
				<label className="auth-field-label" htmlFor="signup-password">
					Password
				</label>
				<div className="auth-input-with-icon">
					<LockOutlinedIcon fontSize="small" />
					<input
						id="signup-password"
						className={`auth-text-input${errors.password ? ' has-error' : ''}`}
						type={showPassword ? 'text' : 'password'}
						placeholder="At least 8 characters"
						value={formData.password}
						onChange={(event) => updateField('password', event.target.value)}
						autoComplete="new-password"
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

			<div className="auth-field-group">
				<label className="auth-field-label" htmlFor="signup-confirm-password">
					Confirm password
				</label>
				<div className="auth-input-with-icon">
					<LockOutlinedIcon fontSize="small" />
					<input
						id="signup-confirm-password"
						className={`auth-text-input${errors.confirmPassword ? ' has-error' : ''}`}
						type={showConfirmPassword ? 'text' : 'password'}
						placeholder="Re-enter your password"
						value={formData.confirmPassword}
						onChange={(event) => updateField('confirmPassword', event.target.value)}
						autoComplete="new-password"
					/>
					<button
						type="button"
						className="auth-password-toggle"
						onClick={() => setShowConfirmPassword((prev) => !prev)}
						aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
					>
						{showConfirmPassword ? <VisibilityOffOutlinedIcon fontSize="small" /> : <VisibilityOutlinedIcon fontSize="small" />}
					</button>
				</div>
				{errors.confirmPassword && <div className="auth-field-error">{errors.confirmPassword}</div>}
			</div>

			<div className="auth-field-group">
				<label className="auth-field-label" htmlFor="signup-type">
					Account type
				</label>
				<select
					id="signup-type"
					className={`auth-select-input${errors.type ? ' has-error' : ''}`}
					value={formData.type}
					onChange={(event) => updateField('type', event.target.value as MemberType)}
				>
					<option value={MemberType.USER}>Traveler</option>
					<option value={MemberType.AGENT}>Guide</option>
				</select>
				{errors.type && <div className="auth-field-error">{errors.type}</div>}
			</div>

			<button type="submit" className="auth-submit-btn" disabled={!canSubmit || isSubmitting}>
				{isSubmitting ? 'Creating account...' : 'Create account'}
			</button>
		</form>
	);
};

export default SignupForm;
