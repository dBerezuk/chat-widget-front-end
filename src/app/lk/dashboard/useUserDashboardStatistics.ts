import { useQuery } from '@tanstack/react-query'

import { QUERY_KEYS } from '@/config'
import { statisticsService } from '@/services'

export function useUserDashboardStatistics(days: number) {
	return useQuery({
		queryKey: QUERY_KEYS.statistics.me(days),
		queryFn: () => statisticsService.getMe(days)
	})
}
