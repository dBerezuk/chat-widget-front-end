import { ArrowRight } from 'lucide-react'

import { ButtonSkeleton } from '@/components/ui'

import { InvitationAccount } from './InvitationAccount'

export function AcceptInvitationSkeleton() {
	return (
		<div className='space-y-4'>
			<InvitationAccount isLoading />
			<p className='text-sm leading-6 text-text-secondary'>
				Make sure this is the email address that received the invitation.
			</p>
			<ButtonSkeleton className='w-full'>
				Accept invitation <ArrowRight className='size-4' aria-hidden='true' />
			</ButtonSkeleton>
			<ButtonSkeleton className='w-full'>Use another account</ButtonSkeleton>
		</div>
	)
}
