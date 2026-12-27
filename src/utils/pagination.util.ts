import { PAGINATION_TAKE } from '@/constants'

export function getNextPageParam(lastPage: unknown[], pages: unknown[][]) {
	return lastPage.length >= PAGINATION_TAKE
		? pages.reduce((total, page) => total + page.length, 0)
		: undefined
}
