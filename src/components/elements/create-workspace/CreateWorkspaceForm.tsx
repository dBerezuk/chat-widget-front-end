import { Button, Field, useModalClose } from '@/components/ui'

import { useCreateWorkspace } from './useCreateWorkspace'

export function CreateWorkspaceForm() {
	const onClose = useModalClose()
	const { register, errors, isPending, onSubmit } = useCreateWorkspace(onClose)

	return (
		<form
			onSubmit={onSubmit}
			noValidate
			className='space-y-6'
			aria-busy={isPending}
		>
			<Field
				{...register('title')}
				label='Workspace name'
				placeholder='e.g. Support team'
				autoComplete='off'
				autoFocus
				aria-required='true'
				disabled={isPending}
				error={errors.title?.message}
			/>

			<div className='flex gap-3 border-t border-border pt-6'>
				<Button
					variant='secondary'
					className='flex-1'
					disabled={isPending}
					onClick={onClose}
				>
					Cancel
				</Button>

				<Button type='submit' className='flex-1' isLoading={isPending}>
					Create workspace
				</Button>
			</div>
		</form>
	)
}
