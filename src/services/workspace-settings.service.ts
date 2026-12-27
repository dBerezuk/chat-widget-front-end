import { apiWithAuth } from '@/api'
import type {
	IWorkspaceSettings,
	TUpdateWorkspaceSettingsRequest
} from '@/types'

class WorkspaceSettingsService {
	async update(
		workspaceId: IWorkspaceSettings['workspaceId'],
		payload: TUpdateWorkspaceSettingsRequest
	) {
		const { data } = await apiWithAuth.patch<IWorkspaceSettings>(
			`/workspace/${workspaceId}/settings`,
			payload
		)

		return data
	}
}

export const workspaceSettingsService = new WorkspaceSettingsService()
