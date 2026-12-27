'use client'

import { use } from 'react'
import { browser } from 'react-dom'

import { Button, CheckboxCard, StatusBanner } from '@/components/ui'

import { useMyGeneralSettings } from './hooks'
import { MyGeneralSettingsSkeleton } from './MyGeneralSettingsSkeleton'

export function MyGeneralSettingsForm() {
	use(browser())

	const {
		settings,
		register,
		errors,
		isDirty,
		isLoading,
		error,
		isPending,
		onSubmit
	} = useMyGeneralSettings()

	return isLoading ? (
		<MyGeneralSettingsSkeleton />
	) : error ? (
		<StatusBanner error={error} />
	) : (
		settings && (
			<form
				noValidate
				onSubmit={onSubmit}
				aria-busy={isPending}
				className='space-y-6'
			>
				<CheckboxCard
					{...register('isAcceptingChats')}
					label='Accept new chats'
					description='Allow new conversations to be assigned to you.'
					disabled={isPending}
					error={errors.isAcceptingChats?.message}
					className='max-w-2xl'
				/>
				<div className='border-t border-border pt-6'>
					<Button type='submit' disabled={!isDirty} isLoading={isPending}>
						Save changes
					</Button>
				</div>
			</form>
		)
	)
}
