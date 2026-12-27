import { Avatar } from '@/components/ui'
import { concatStrings } from '@/utils'

import type { IReportMemberRow } from './report-members.types'

interface IReportMemberIdentityProps {
	member: IReportMemberRow
}

export function ReportMemberIdentity({ member }: IReportMemberIdentityProps) {
	const name = member.isUnassigned
		? 'Unassigned'
		: member.user
			? concatStrings(member.user.firstName, member.user.lastName)
			: 'Deleted user'
	const description = member.isUnassigned
		? 'No assignee'
		: (member.role?.toLowerCase() ?? 'Former member')

	return (
		<div className='flex items-center gap-2.5'>
			<Avatar name={name} />
			<div className='min-w-0'>
				<p className='truncate font-medium'>{name}</p>
				<p className='text-xs text-text-muted capitalize'>{description}</p>
			</div>
		</div>
	)
}
