import { storageService } from '@/services'

const getStorageKey = (publicKey: string) => `chat-widget:visitor:${publicKey}`

export const getVisitorToken = (publicKey: string) => {
	try {
		return storageService.get(getStorageKey(publicKey)) ?? undefined
	} catch {
		return undefined
	}
}

export const saveVisitorToken = (publicKey: string, token: string) => {
	try {
		storageService.set(getStorageKey(publicKey), token)
	} catch {}
}
