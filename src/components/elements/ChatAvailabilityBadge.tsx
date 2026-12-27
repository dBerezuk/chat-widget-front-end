import { Badge } from '@/components/ui'
import type { IWorkloadMember } from '@/types'

type TChatAvailabilityBadgeProps = Pick<
	IWorkloadMember,
	'isAcceptingChats' | 'isWorkingNow'
>

export function ChatAvailabilityBadge({
	isAcceptingChats,
	isWorkingNow
}: TChatAvailabilityBadgeProps) {
	const isAvailable = isAcceptingChats && isWorkingNow

	return (
		<Badge variant={isAvailable ? 'success' : 'neutral'}>
			{!isAcceptingChats
				? 'Paused'
				: isWorkingNow
					? 'Accepting chats'
					: 'Off hours'}
		</Badge>
	)
}
