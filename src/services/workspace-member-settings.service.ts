import { apiWithAuth } from '@/api'
import type {
	IWorkspaceMember,
	IWorkspaceMemberSettings,
	TUpdateWorkspaceMemberSettingsRequest
} from '@/types'

class WorkspaceMemberSettingsService {
	async updateMe(
		workspaceId: IWorkspaceMember['workspaceId'],
		payload: TUpdateWorkspaceMemberSettingsRequest
	) {
		const { data } = await apiWithAuth.patch<IWorkspaceMemberSettings>(
			`/workspace/${workspaceId}/members/me/settings`,
			payload
		)
		return data
	}
}

export const workspaceMemberSettingsService =
	new WorkspaceMemberSettingsService()
