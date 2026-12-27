'use client'

import { Building2, Link2Off } from 'lucide-react'

import { Button, Link } from '@/components/ui'
import { PAGES } from '@/config/pages.config'
import { EWorkspaceMemberRole, type IWorkspaceInvitationPreview } from '@/types'

import { AcceptInvitation } from './accept-invitation'

interface IInvitationPageProps {
	token?: string
	invitation?: IWorkspaceInvitationPreview
	isAuthenticated: boolean
}

export function InvitationPage({
	token,
	invitation,
	isAuthenticated
}: IInvitationPageProps) {
	const Icon = invitation ? Building2 : Link2Off
	const role =
		invitation?.role === EWorkspaceMemberRole.ADMIN ? 'Admin' : 'Agent'

	return (
		<section
			aria-labelledby='invitation-title'
			className='w-full max-w-[420px] rounded-2xl border border-border/80 bg-surface p-5 shadow-xl shadow-text-primary/5 sm:p-6'
		>
			<header className="mb-5 text-center after:mt-5 after:block after:h-[0.5px] after:bg-linear-to-r after:from-transparent after:via-border-strong/50 after:to-transparent after:content-['']">
				<div
					className='mx-auto mb-3 flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary'
					aria-hidden='true'
				>
					<Icon className='size-6' strokeWidth={1.7} />
				</div>
				<h1
					id='invitation-title'
					className='truncate text-2xl font-semibold tracking-tight'
					title={invitation?.workspaceTitle}
				>
					{invitation
						? `Join ${invitation.workspaceTitle}`
						: 'Invalid invitation link'}
				</h1>
				<p className='mt-2 text-sm leading-5 text-text-secondary'>
					{invitation
						? `You've been invited to join as an ${role}.`
						: 'This invitation is invalid or expired. Ask for a new link.'}
				</p>
			</header>
			{token ? (
				isAuthenticated ? (
					<AcceptInvitation token={token} />
				) : (
					<div className='space-y-3'>
						<p className='text-center text-sm leading-6 text-text-secondary'>
							Sign in or create an account using the email address that received
							your invitation.
						</p>
						<Button
							href={PAGES.withInvitation(PAGES.login, token)}
							className='w-full'
							prefetch={false}
						>
							Sign in
						</Button>
						<Button
							href={PAGES.withInvitation(PAGES.register, token)}
							variant='secondary'
							className='w-full'
							prefetch={false}
						>
							Create an account
						</Button>
					</div>
				)
			) : (
				<Button
					href={isAuthenticated ? PAGES.lk : PAGES.login}
					className='w-full'
				>
					{isAuthenticated ? 'Go to workspaces' : 'Back to sign in'}
				</Button>
			)}
			{token && isAuthenticated && (
				<Link href={PAGES.lk} className='mx-auto mt-4 block w-fit text-sm'>
					Back to workspaces
				</Link>
			)}
		</section>
	)
}
