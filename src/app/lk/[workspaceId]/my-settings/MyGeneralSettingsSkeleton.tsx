import { ButtonSkeleton, CheckboxCardSkeleton } from '@/components/ui'

export function MyGeneralSettingsSkeleton() {
	return (
		<div
			role='status'
			aria-label='Loading personal settings'
			className='space-y-6'
		>
			<CheckboxCardSkeleton
				label='Accept new chats'
				description='Allow new conversations to be assigned to you.'
				className='max-w-2xl'
			/>
			<div className='border-t border-border pt-6'>
				<ButtonSkeleton>Save changes</ButtonSkeleton>
			</div>
		</div>
	)
}
