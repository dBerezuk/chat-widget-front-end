import { apiWithAuth } from '@/api'
import type {
	IPagination,
	IWorkspaceMember,
	IWorkspaceMemberWithSettings,
	IWorkspaceMemberWithUser,
	TUpdateWorkspaceMemberRequest
} from '@/types'

class WorkspaceMemberService {
	private readonly path = '/workspace'

	async getMe(workspaceId: IWorkspaceMember['workspaceId']) {
		const { data } = await apiWithAuth.get<IWorkspaceMemberWithSettings>(
			`${this.path}/${workspaceId}/members/me`
		)
		return data
	}

	async getAll(
		workspaceId: IWorkspaceMember['workspaceId'],
		params: IPagination
	) {
		const { data } = await apiWithAuth.get<IWorkspaceMemberWithUser[]>(
			`${this.path}/${workspaceId}/members`,
			{ params }
		)

		return data
	}

	async updateRole(
		workspaceId: IWorkspaceMember['workspaceId'],
		id: IWorkspaceMember['id'],
		payload: TUpdateWorkspaceMemberRequest
	) {
		const { data } = await apiWithAuth.patch<IWorkspaceMember>(
			`${this.path}/${workspaceId}/members/${id}`,
			payload
		)

		return data
	}

	async remove(
		workspaceId: IWorkspaceMember['workspaceId'],
		id: IWorkspaceMember['id']
	) {
		await apiWithAuth.delete(`${this.path}/${workspaceId}/members/${id}`)
	}

	async leave(workspaceId: IWorkspaceMember['workspaceId']) {
		await apiWithAuth.delete(`${this.path}/${workspaceId}/members/leave`)
	}
}

export const workspaceMemberService = new WorkspaceMemberService()
