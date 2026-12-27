'use client'

import { ArrowRight } from 'lucide-react'

import { useLogout } from '@/components/elements/logout/useLogout'
import { Button } from '@/components/ui'
import { PAGES } from '@/config/pages.config'
import { useProfile } from '@/hooks'

import { InvitationAccount } from './InvitationAccount'
import { useAcceptInvitation } from './useAcceptInvitation'

interface IAcceptInvitationProps {
	token: string
}

export function AcceptInvitation({ token }: IAcceptInvitationProps) {
	const { user, name, isPending: isProfileLoading } = useProfile()

	const { onAccept, isPending } = useAcceptInvitation(token)
	const { onLogout, isPending: isSigningOut } = useLogout(
		PAGES.withInvitation(PAGES.login, token)
	)

	return (
		<div className='space-y-4'>
			<InvitationAccount
				name={name}
				email={user?.email}
				isLoading={isProfileLoading}
			/>
			<p className='text-sm leading-6 text-text-secondary'>
				Make sure this is the email address that received the invitation.
			</p>
			<Button
				onClick={onAccept}
				isLoading={isPending}
				disabled={!user || isProfileLoading || isSigningOut}
				className='w-full gap-2'
			>
				Accept invitation <ArrowRight className='size-4' aria-hidden='true' />
			</Button>
			<Button
				variant='secondary'
				onClick={onLogout}
				isLoading={isSigningOut}
				disabled={isPending}
				className='w-full'
			>
				Use another account
			</Button>
		</div>
	)
}
