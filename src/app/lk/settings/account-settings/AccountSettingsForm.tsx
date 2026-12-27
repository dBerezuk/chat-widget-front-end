'use client'

import { use } from 'react'
import { browser } from 'react-dom'

import { Button, Field } from '@/components/ui'

import { AccountSettingsSkeleton } from './AccountSettingsSkeleton'
import { useAccountSettings } from './useAccountSettings'

export function AccountSettingsForm() {
	use(browser())

	const { user, register, errors, isDirty, isLoading, isPending, onSubmit } =
		useAccountSettings()

	return isLoading ? (
		<AccountSettingsSkeleton />
	) : (
		user && (
			<form
				onSubmit={onSubmit}
				noValidate
				aria-busy={isPending}
				className='space-y-6'
			>
				<div className='grid gap-4 sm:grid-cols-2'>
					<Field
						{...register('firstName')}
						label='First name'
						placeholder='First name'
						autoComplete='given-name'
						aria-required='true'
						disabled={isPending}
						error={errors.firstName?.message}
					/>

					<Field
						{...register('lastName')}
						label='Last name'
						placeholder='Last name'
						autoComplete='family-name'
						aria-required='true'
						disabled={isPending}
						error={errors.lastName?.message}
					/>
				</div>

				<Field
					{...register('email')}
					type='email'
					label='Email address'
					placeholder='you@example.com'
					autoComplete='email'
					aria-required='true'
					disabled={isPending}
					error={errors.email?.message}
				/>

				<div className='space-y-2'>
					<Field
						{...register('password')}
						type='password'
						label='New password'
						placeholder='At least 8 characters'
						autoComplete='new-password'
						aria-describedby='password-hint'
						disabled={isPending}
						error={errors.password?.message}
					/>

					<p id='password-hint' className='text-xs text-text-muted'>
						Leave blank to keep your current password.
					</p>
				</div>

				<div className='border-t border-border pt-6'>
					<Button type='submit' disabled={!isDirty} isLoading={isPending}>
						Save changes
					</Button>
				</div>
			</form>
		)
	)
}
