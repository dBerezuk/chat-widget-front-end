'use client'

import { CheckCircle2 } from 'lucide-react'

import { Button, ErrorMessage, Link } from '@/components/ui'
import { AUTH_CONFIG } from '@/config/auth.config'
import { PAGES } from '@/config/pages.config'

import type { IAuthProps } from './auth.types'
import { AuthFields } from './AuthFields'
import { AuthHeader } from './AuthHeader'
import { useAuth } from './useAuth'

export function Auth({ mode, token, invitationToken }: IAuthProps) {
	const content = AUTH_CONFIG[mode]
	const { form, errors, tokenError, isComplete, mutation, onSubmit } = useAuth(
		mode,
		token,
		invitationToken
	)

	return (
		<section
			aria-labelledby='auth-title'
			className='w-full max-w-[420px] rounded-2xl border border-border/80 bg-surface p-5 shadow-xl shadow-text-primary/5 sm:p-6'
		>
			<AuthHeader title={content.title} description={content.description} />

			{isComplete && (
				<div className='space-y-5 text-center'>
					<div
						role='status'
						className='rounded-xl bg-success-soft p-4 text-sm leading-6 text-success'
					>
						<CheckCircle2 className='mx-auto mb-2 size-6' aria-hidden='true' />
						{content.successMessage}
					</div>

					<Button
						href={PAGES.withInvitation(PAGES.login, invitationToken)}
						className='flex w-full'
					>
						Back to sign in
					</Button>
				</div>
			)}

			{!isComplete && (
				<ErrorMessage
					message={tokenError}
					className='rounded-lg bg-danger-soft px-3 py-2.5 text-sm'
				/>
			)}

			{!isComplete && !tokenError && (
				<form
					method='post'
					onSubmit={onSubmit}
					noValidate
					className='space-y-4'
					aria-busy={mutation.isPending}
				>
					<AuthFields
						invitationToken={invitationToken}
						mode={mode}
						register={form.register}
						errors={errors}
						isPending={mutation.isPending}
					/>
					<ErrorMessage message={errors.root?.message} />

					<Button
						type='submit'
						className='flex w-full'
						isLoading={mutation.isPending}
					>
						{content.buttonText}
					</Button>
				</form>
			)}

			{!isComplete && (
				<p className='mt-4 text-center text-sm leading-6 text-text-secondary'>
					{content.footerText}{' '}
					<Link
						href={PAGES.withInvitation(content.footerHref, invitationToken)}
					>
						{content.footerLabel}
					</Link>
				</p>
			)}
		</section>
	)
}
