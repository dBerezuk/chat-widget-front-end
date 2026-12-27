'use client'

import { Mail, UserPlus } from 'lucide-react'

import { Modal } from '@/components/ui'

import { InviteEmployeeForm } from './InviteEmployeeForm'

export function InviteEmployee() {
	return (
		<Modal
			trigger={
				<>
					<UserPlus className='size-4' strokeWidth={1.7} aria-hidden='true' />
					Invite employee
				</>
			}
			triggerProps={{ className: 'w-full sm:w-auto lg:min-h-9 lg:py-1.5' }}
			title='Invite an employee'
			description='Send an email invitation to join this workspace as an agent.'
			icon={<Mail className='size-11' strokeWidth={1.4} />}
		>
			<InviteEmployeeForm />
		</Modal>
	)
}
