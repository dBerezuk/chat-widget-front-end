import { Button, Field, useModalClose } from '@/components/ui'

import { useInviteEmployee } from './useInviteEmployee'

export function InviteEmployeeForm() {
	const onClose = useModalClose()
	const { register, errors, isPending, onSubmit } = useInviteEmployee(onClose)

	return (
		<form
			onSubmit={onSubmit}
			noValidate
			className='space-y-6'
			aria-busy={isPending}
		>
			<Field
				{...register('email')}
				type='email'
				label='Email address'
				placeholder='colleague@example.com'
				autoComplete='email'
				autoFocus
				aria-required='true'
				disabled={isPending}
				error={errors.email?.message}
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
					Send invitation
				</Button>
			</div>
		</form>
	)
}
