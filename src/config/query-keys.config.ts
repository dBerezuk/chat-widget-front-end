import type { IWorkspace, TAuthMode, TReportDateRange } from '@/types'

class QueryKeys {
	readonly user = {
		me: ['user', 'me'] as const,
		update: ['user', 'update'] as const,
		updateSettings: ['user', 'update-settings'] as const,
		remove: ['user', 'remove'] as const
	}

	readonly workspace = {
		all: ['workspace', 'all'] as const,
		search: (search: string) => ['workspace', 'all', search] as const,
		create: ['workspace', 'create'] as const,
		scope: (id: IWorkspace['id']) => ['workspace', id] as const,
		byId: (id: IWorkspace['id']) => ['workspace', id, 'detail'] as const,
		update: (id: IWorkspace['id']) => ['workspace', id, 'update'] as const,
		updateSettings: (id: IWorkspace['id']) =>
			['workspace', id, 'update-settings'] as const,
		transferOwnership: (id: IWorkspace['id']) =>
			['workspace', id, 'transfer-ownership'] as const,
		remove: (id: IWorkspace['id']) => ['workspace', id, 'remove'] as const,
		leave: (id: IWorkspace['id']) => ['workspace', id, 'leave'] as const,
		members: (id: IWorkspace['id']) => ['workspace', id, 'members'] as const,
		memberMe: (id: IWorkspace['id']) => ['workspace', id, 'member-me'] as const,
		updateMemberSettings: (id: IWorkspace['id']) =>
			['workspace', id, 'update-member-settings'] as const,
		updateMemberRole: (id: IWorkspace['id']) =>
			['workspace', id, 'update-member-role'] as const,
		invite: (id: IWorkspace['id']) => ['workspace', id, 'invite'] as const,
		acceptInvitation: ['workspace', 'accept-invitation'] as const,
		removeMember: (id: IWorkspace['id']) =>
			['workspace', id, 'remove-member'] as const,
		removeInvitation: (id: IWorkspace['id']) =>
			['workspace', id, 'remove-invitation'] as const,
		invitations: (id: IWorkspace['id']) =>
			['workspace', id, 'invitations'] as const
	}

	readonly statistics = {
		report: (id: IWorkspace['id'], { from, to }: TReportDateRange) =>
			['workspace', id, 'statistics', 'report', from, to] as const,
		me: (days: number) => ['statistics', 'me', days] as const,
		dashboard: (id: IWorkspace['id'], days: number) =>
			['workspace', id, 'statistics', 'dashboard', days] as const
	}

	readonly widget = {
		byWorkspace: (id: IWorkspace['id']) => ['workspace', id, 'widget'] as const,
		update: (id: IWorkspace['id']) =>
			['workspace', id, 'widget', 'update'] as const
	}

	readonly chat = {
		workspace: (id: string) => ['chat', 'workspace', id] as const,
		conversationLists: (id: string) =>
			['chat', 'workspace', id, 'conversations'] as const,
		conversations: (id: string, status?: string, search?: string) =>
			['chat', 'workspace', id, 'conversations', status, search] as const,
		conversation: (id: string, conversationId: string) =>
			['chat', 'workspace', id, 'conversation', conversationId] as const,
		messages: (id: string, conversationId: string) =>
			['chat', 'workspace', id, 'messages', conversationId] as const,
		visitor: (publicKey: string, token?: string) =>
			['chat', 'visitor', publicKey, token] as const,
		visitorMessages: (
			publicKey: string,
			token: string | undefined,
			conversationId: string
		) =>
			['chat', 'visitor', publicKey, token, 'messages', conversationId] as const
	}

	auth(mode: TAuthMode | 'logout') {
		return ['auth', mode] as const
	}
}

export const QUERY_KEYS = new QueryKeys()
