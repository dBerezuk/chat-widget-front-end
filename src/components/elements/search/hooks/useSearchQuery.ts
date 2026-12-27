import { useDebounce, useWorkspaces } from '@/hooks'

export function useSearchQuery(search: string, isShow: boolean) {
	const normalizedSearch = search.trim()
	const searchTerm = useDebounce(normalizedSearch)
	const isOpen = isShow && !!normalizedSearch

	const { workspaces, isPending, isError } = useWorkspaces(
		isOpen ? searchTerm : ''
	)
	const isLoading = isPending || normalizedSearch !== searchTerm

	return { workspaces, isOpen, isLoading, isError }
}
