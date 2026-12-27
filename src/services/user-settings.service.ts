import { apiWithAuth } from '@/api'
import type { IUserSettings, TUpdateUserSettingsRequest } from '@/types'

class UserSettingsService {
	private readonly path = '/user/settings'

	async update(payload: TUpdateUserSettingsRequest) {
		const { data } = await apiWithAuth.patch<IUserSettings>(this.path, payload)

		return data
	}
}

export const userSettingsService = new UserSettingsService()
