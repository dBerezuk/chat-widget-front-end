import { apiWithAuth } from '@/api'
import type {
	IDashboardStatistics,
	IReportStatistics,
	IUserDashboardStatistics,
	IWorkspace,
	TReportDateRange
} from '@/types'

class StatisticsService {
	async getReport(workspaceId: IWorkspace['id'], range: TReportDateRange) {
		const { data } = await apiWithAuth.get<IReportStatistics>(
			`/workspace/${workspaceId}/statistics/report`,
			{ params: range }
		)

		return data
	}

	async getMe(days: number) {
		const { data } = await apiWithAuth.get<IUserDashboardStatistics>(
			'/statistics/me',
			{ params: { days } }
		)

		return data
	}

	async getDashboard(workspaceId: IWorkspace['id'], days: number) {
		const { data } = await apiWithAuth.get<IDashboardStatistics>(
			`/workspace/${workspaceId}/statistics/dashboard`,
			{ params: { days } }
		)

		return data
	}
}

export const statisticsService = new StatisticsService()
