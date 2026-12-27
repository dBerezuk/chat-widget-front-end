import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'

import { QUERY_KEYS } from '@/config'
import { statisticsService } from '@/services'
import type { TWorkspaceParams } from '@/types'

export function useDashboardStatistics(days: number) {
	const { workspaceId } = useParams<TWorkspaceParams>()

	return useQuery({
		queryKey: QUERY_KEYS.statistics.dashboard(workspaceId, days),
		queryFn: () => statisticsService.getDashboard(workspaceId, days)
	})
}
