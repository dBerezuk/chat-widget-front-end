import type { IReportMember } from '@/types'

export interface IReportMemberRow extends Omit<
	IReportMember,
	'sentMessages' | 'participatedConversations'
> {
	id: string
	isUnassigned?: boolean
	sentMessages: number | null
	participatedConversations: number | null
}
