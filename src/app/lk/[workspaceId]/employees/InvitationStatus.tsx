import dayjs from 'dayjs'

import { Badge } from '@/components/ui'
import type { IWorkspaceInvitation } from '@/types'

interface IInvitationStatusProps {
	expiresAt: IWorkspaceInvitation['expiresAt']
}

export function InvitationStatus({ expiresAt }: IInvitationStatusProps) {
	const isExpired = !dayjs(expiresAt).isAfter(dayjs())

	return (
		<Badge
			variant={isExpired ? 'neutral' : 'warning'}
			className={isExpired ? 'text-text-muted' : undefined}
		>
			{isExpired ? 'Expired' : 'Pending'}
		</Badge>
	)
}
