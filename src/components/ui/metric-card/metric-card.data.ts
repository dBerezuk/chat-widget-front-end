import type { IMetricCardProps } from './metric-card.types'

export const METRIC_CARD_VARIANTS: Record<
	NonNullable<IMetricCardProps['variant']>,
	string
> = {
	neutral: 'bg-surface-hover text-text-secondary',
	primary: 'bg-primary-soft text-primary',
	success: 'bg-success-soft text-success',
	warning: 'bg-warning-soft text-warning',
	danger: 'bg-danger-soft text-danger',
	info: 'bg-info-soft text-info'
}
