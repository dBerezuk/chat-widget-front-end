'use client'

import { use } from 'react'
import { browser } from 'react-dom'

import { ConfirmModal, Dropdown, StatusBanner } from '@/components/ui'

import { CurrentWorkspaceOwner } from './CurrentWorkspaceOwner'
import { NewWorkspaceOwner } from './NewWorkspaceOwner'
import { useWorkspaceOwnership } from './useWorkspaceOwnership'
import { WorkspaceOwnershipNotice } from './WorkspaceOwnershipNotice'
import { WorkspaceOwnershipSkeleton } from './WorkspaceOwnershipSkeleton'

export function WorkspaceOwnershipForm() {
	use(browser())

	const {
		user,
		isOwner,
		isReady,
		isLoading,
		error,
		isPending,
		selectedUserId,
		selectedMember,
		options,
		hasMore,
		isLoadingMore,
		onLoadMore,
		onSelectOwner,
		onTransfer
	} = useWorkspaceOwnership()

	return isLoading ? (
		<WorkspaceOwnershipSkeleton />
	) : error ? (
		<StatusBanner error={error} />
	) : (
		isReady &&
		user &&
		(isOwner ? (
			<form
				onSubmit={event => event.preventDefault()}
				aria-busy={isPending}
				className='space-y-6'
			>
				<div className='max-w-md space-y-5'>
					<CurrentWorkspaceOwner user={user} />

					<NewWorkspaceOwner>
						{options.length > 0 && (
							<Dropdown
								value={selectedUserId}
								options={options}
								pagination={{ hasMore, isLoadingMore, onLoadMore }}
								onChange={onSelectOwner}
								label='New owner'
								placeholder='Select a workspace member'
								disabled={isPending}
								className='grid w-full sm:w-full'
							/>
						)}
					</NewWorkspaceOwner>
					<WorkspaceOwnershipNotice />
				</div>

				<div className='border-t border-border pt-6'>
					<ConfirmModal
						trigger='Transfer ownership'
						triggerProps={{ disabled: !selectedMember || isPending }}
						title='Transfer ownership?'
						description={`Transfer this workspace to ${selectedMember?.user.email ?? 'the selected member'}? You will become an agent and lose owner permissions.`}
						confirmLabel='Transfer'
						onConfirm={onTransfer}
						isPending={isPending}
					/>
				</div>
			</form>
		) : (
			<StatusBanner
				variant='forbidden'
				description='Only the workspace owner can transfer ownership.'
			/>
		))
	)
}
