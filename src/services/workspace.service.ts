import { apiWithAuth } from '@/api'
import type {
	IWorkspace,
	IWorkspaceWithRole,
	IWorkspaceWithWidget,
	TCreateWorkspaceRequest,
	TTransferWorkspaceOwnershipRequest,
	TUpdateWorkspaceRequest
} from '@/types'

class WorkspaceService {
	private readonly path = '/workspace'

	async create(payload: TCreateWorkspaceRequest) {
		const { data } = await apiWithAuth.post<IWorkspaceWithWidget>(
			this.path,
			payload
		)

		return data
	}

	async getAll(search?: string) {
		const { data } = await apiWithAuth.get<IWorkspaceWithRole[]>(this.path, {
			params: { search }
		})

		return data
	}

	async getById(id: IWorkspace['id']) {
		const { data } = await apiWithAuth.get<IWorkspaceWithWidget>(
			`${this.path}/${id}`
		)

		return data
	}

	async update(id: IWorkspace['id'], payload: TUpdateWorkspaceRequest) {
		const { data } = await apiWithAuth.patch<IWorkspace>(
			`${this.path}/${id}`,
			payload
		)

		return data
	}

	async remove(id: IWorkspace['id']) {
		await apiWithAuth.delete(`${this.path}/${id}`)
	}

	async transferOwnership(
		id: IWorkspace['id'],
		payload: TTransferWorkspaceOwnershipRequest
	) {
		const { data } = await apiWithAuth.patch<IWorkspaceWithWidget>(
			`${this.path}/${id}/ownership`,
			payload
		)

		return data
	}
}

export const workspaceService = new WorkspaceService()
