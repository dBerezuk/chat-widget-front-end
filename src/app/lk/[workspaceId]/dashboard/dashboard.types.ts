import type { IMetricCardProps } from '@/components/ui'
import type { IDashboardSummary } from '@/types'

export interface IDashboardMetric extends Pick<
	IMetricCardProps,
	'label' | 'icon' | 'variant'
> {
	key: keyof IDashboardSummary
}
