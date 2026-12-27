export const DEFAULT_STATISTICS_DAYS = 7
export const MAX_STATISTICS_DAYS = 90

export const STATISTICS_PERIODS = [7, 14, 30, MAX_STATISTICS_DAYS].map(
	days => ({
		value: String(days),
		label: `Last ${days} days`
	})
)
