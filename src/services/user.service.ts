import { apiWithAuth } from '@/api'
import type { IUser, TUpdateUserRequest } from '@/types'

import { cookieService } from './cookie.service'

class UserService {
	private readonly path = '/user'

	async me() {
		const { data } = await apiWithAuth.get<IUser>(`${this.path}/me`)

		return data
	}

	async update(payload: TUpdateUserRequest) {
		const { data } = await apiWithAuth.patch<IUser>(`${this.path}/me`, payload)

		return data
	}

	async remove() {
		await apiWithAuth.delete(`${this.path}/me`)

		cookieService.remove('accessToken')
	}
}

export const userService = new UserService()
