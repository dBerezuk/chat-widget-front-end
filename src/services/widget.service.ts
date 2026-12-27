import { api, apiWithAuth } from '@/api'
import type { IWidget, TPublicWidget, TUpdateWidgetRequest } from '@/types'

class WidgetService {
	private readonly path = '/workspace'

	async getByPublicKey(publicKey: IWidget['publicKey']) {
		const { data } = await api.get<TPublicWidget>(
			`${this.path}/widget/public/${encodeURIComponent(publicKey)}`
		)

		return data
	}

	async getByWorkspaceId(workspaceId: IWidget['workspaceId']) {
		const { data } = await apiWithAuth.get<IWidget>(
			`${this.path}/${workspaceId}/widget`
		)

		return data
	}

	async update(
		workspaceId: IWidget['workspaceId'],
		payload: TUpdateWidgetRequest
	) {
		const { data } = await apiWithAuth.patch<IWidget>(
			`${this.path}/${workspaceId}/widget`,
			payload
		)

		return data
	}
}

export const widgetService = new WidgetService()
