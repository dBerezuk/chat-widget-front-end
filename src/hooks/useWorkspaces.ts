'use client'

import { useQuery } from '@tanstack/react-query'

import { QUERY_KEYS } from '@/config/query-keys.config'
import { workspaceService } from '@/services'

export function useWorkspaces(search?: string) {
	const {
		data: workspaces = [],
		isPending,
		isError
	} = useQuery({
		queryKey:
			search === undefined
				? QUERY_KEYS.workspace.all
				: QUERY_KEYS.workspace.search(search),
		queryFn: () => workspaceService.getAll(search),
		enabled: search === undefined || !!search,
		staleTime: 60 * 1000
	})

	return { workspaces, isPending, isError }
}
