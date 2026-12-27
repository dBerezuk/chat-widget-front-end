import { Avatar } from '@/components/ui'
import type { IWorkloadMember } from '@/types'
import { concatStrings } from '@/utils'

interface IWorkloadMemberIdentityProps {
	member: IWorkloadMember
}

export function WorkloadMemberIdentity({
	member
}: IWorkloadMemberIdentityProps) {
	const name = concatStrings(member.user.firstName, member.user.lastName)

	return (
		<div className='flex items-center gap-2.5'>
			<Avatar name={name} />
			<div className='min-w-0'>
				<p className='font-medium'>{name}</p>
				<p className='text-xs text-text-muted capitalize'>
					{member.role.toLowerCase()}
				</p>
			</div>
		</div>
	)
}
