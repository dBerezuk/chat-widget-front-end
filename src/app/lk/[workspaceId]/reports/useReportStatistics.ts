import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'

import { QUERY_KEYS } from '@/config'
import { statisticsService } from '@/services'
import type { TReportDateRange, TWorkspaceParams } from '@/types'

export function useReportStatistics(range: TReportDateRange) {
	const { workspaceId } = useParams<TWorkspaceParams>()

	return useQuery({
		queryKey: QUERY_KEYS.statistics.report(workspaceId, range),
		queryFn: () => statisticsService.getReport(workspaceId, range)
	})
}
