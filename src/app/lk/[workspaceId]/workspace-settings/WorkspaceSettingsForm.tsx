'use client'

import { Button, Field, StatusBanner } from '@/components/ui'

import { useWorkspaceSettings } from './useWorkspaceSettings'
import { WorkspaceSettingsSkeleton } from './WorkspaceSettingsSkeleton'

export function WorkspaceSettingsForm() {
	const {
		workspace,
		register,
		errors,
		isDirty,
		isLoading,
		error,
		isPending,
		onSubmit
	} = useWorkspaceSettings()

	return isLoading ? (
		<WorkspaceSettingsSkeleton />
	) : error ? (
		<StatusBanner error={error} />
	) : workspace ? (
		<form
			onSubmit={onSubmit}
			noValidate
			aria-busy={isPending}
			className='space-y-6'
		>
			<Field
				{...register('title')}
				label='Workspace name'
				placeholder='e.g. Support team'
				autoComplete='off'
				aria-required='true'
				disabled={isPending}
				error={errors.title?.message}
			/>

			<Field
				{...register('description')}
				type='textarea'
				label='Description'
				placeholder='What does your workspace do?'
				autoComplete='off'
				disabled={isPending}
				error={errors.description?.message}
			/>

			<div className='border-t border-border pt-6'>
				<Button type='submit' isLoading={isPending} disabled={!isDirty}>
					Save changes
				</Button>
			</div>
		</form>
	) : null
}
