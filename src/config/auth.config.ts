import type {
	IAuthContent,
	IAuthField,
	TAuthFieldName
} from '@/components/elements/auth/auth.types'
import type { TAuthMode } from '@/types'

import { PAGES } from './pages.config'

export const AUTH_FIELDS: Record<TAuthFieldName, IAuthField> = {
	firstName: {
		label: 'First name',
		type: 'text',
		placeholder: 'First name',
		autoComplete: 'given-name'
	},
	lastName: {
		label: 'Last name',
		type: 'text',
		placeholder: 'Last name',
		autoComplete: 'family-name'
	},
	email: {
		label: 'Email',
		type: 'email',
		placeholder: 'you@example.com',
		autoComplete: 'email'
	},
	password: {
		label: 'Password',
		type: 'password',
		placeholder: 'At least 8 characters',
		autoComplete: 'current-password'
	},
	confirmPassword: {
		label: 'Confirm password',
		type: 'password',
		placeholder: 'Repeat your password',
		autoComplete: 'new-password'
	}
}

export const AUTH_CONFIG: Record<TAuthMode, IAuthContent> = {
	login: {
		title: 'Welcome back',
		description: 'Sign in to manage your conversations and your team.',
		buttonText: 'Sign in',
		fields: ['email', 'password'],
		footerText: 'New to Chat Widget?',
		footerLabel: 'Create an account',
		footerHref: PAGES.register
	},
	register: {
		title: 'Create your account',
		description: 'A better conversation with your customers starts here.',
		buttonText: 'Create account',
		fields: ['firstName', 'lastName', 'email', 'password', 'confirmPassword'],
		footerText: 'Already have an account?',
		footerLabel: 'Sign in',
		footerHref: PAGES.login
	},
	'forgot-password': {
		title: 'Forgot your password?',
		description: 'Enter your email and we will send you a reset link.',
		buttonText: 'Send reset link',
		fields: ['email'],
		footerText: 'Remember your password?',
		footerLabel: 'Back to sign in',
		footerHref: PAGES.login,
		successMessage:
			'If an account exists with this email, we have sent a password reset link. Check your inbox and spam folder.'
	},
	'reset-password': {
		title: 'Set a new password',
		description: 'Choose a new password to keep your account secure.',
		buttonText: 'Reset password',
		fields: ['password', 'confirmPassword'],
		footerText: 'Need another reset link?',
		footerLabel: 'Request a new link',
		footerHref: PAGES.forgotPassword,
		successMessage:
			'Your password has been reset. You can now sign in with your new password.'
	}
}
