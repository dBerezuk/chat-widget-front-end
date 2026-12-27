import { IS_SERVER } from '@/constants'

type TStorage = 'localStorage' | 'sessionStorage'

class StorageService {
	private getStorage(storage: TStorage) {
		return IS_SERVER ? null : window[storage]
	}

	get(key: string, storage: TStorage = 'localStorage') {
		return this.getStorage(storage)?.getItem(key) ?? null
	}

	set(key: string, value: string, storage: TStorage = 'localStorage') {
		this.getStorage(storage)?.setItem(key, value)
	}

	remove(key: string, storage: TStorage = 'localStorage') {
		this.getStorage(storage)?.removeItem(key)
	}
}

export const storageService = new StorageService()
