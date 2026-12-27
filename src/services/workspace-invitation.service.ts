import { isAxiosError } from 'axios'

import { api, apiWithAuth } from '@/api'
import type {
	IPagination,
	IWorkspaceInvitation,
	IWorkspaceInvitationPreview,
	IWorkspaceInvitationTokenRequest,
	IWorkspaceMember,
	TSendWorkspaceInvitationRequest
} from '@/types'

class WorkspaceInvitationService {
	private readonly path = '/workspace'

	async getAll(
		workspaceId: IWorkspaceInvitation['workspaceId'],
		params: IPagination
	) {
		const { data } = await apiWithAuth.get<IWorkspaceInvitation[]>(
			`${this.path}/${workspaceId}/invitations`,
			{ params }
		)

		return data
	}

	async send(
		workspaceId: IWorkspaceInvitation['workspaceId'],
		payload: TSendWorkspaceInvitationRequest
	) {
		const { data } = await apiWithAuth.post<IWorkspaceInvitation>(
			`${this.path}/${workspaceId}/invitations`,
			payload
		)

		return data
	}

	async remove(
		workspaceId: IWorkspaceInvitation['workspaceId'],
		id: IWorkspaceInvitation['id']
	) {
		await apiWithAuth.delete(`${this.path}/${workspaceId}/invitations/${id}`)
	}

	async getPreview(payload: IWorkspaceInvitationTokenRequest) {
		const { data } = await api
			.post<IWorkspaceInvitationPreview>(
				`${this.path}/invitations/preview`,
				payload
			)
			.catch(error => {
				if (isAxiosError(error) && error.response?.status === 404)
					return { data: null }
				throw new Error('Unable to load workspace invitation')
			})

		return data
	}

	async accept(payload: IWorkspaceInvitationTokenRequest) {
		const { data } = await apiWithAuth.post<IWorkspaceMember>(
			`${this.path}/invitations/accept`,
			payload
		)

		return data
	}
}

export const workspaceInvitationService = new WorkspaceInvitationService()
