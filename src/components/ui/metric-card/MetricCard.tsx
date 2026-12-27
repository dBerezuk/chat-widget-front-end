import { cn } from '@/utils'

import { METRIC_CARD_VARIANTS } from './metric-card.data'
import type { IMetricCardProps } from './metric-card.types'

export function MetricCard({
	label,
	value,
	icon: Icon,
	variant = 'primary',
	className
}: IMetricCardProps) {
	return (
		<div
			className={cn(
				'min-w-0 rounded-xl border border-border bg-background/45 p-4',
				className
			)}
		>
			<span
				className={cn(
					'mb-3 flex size-9 items-center justify-center rounded-lg',
					METRIC_CARD_VARIANTS[variant]
				)}
			>
				<Icon className='size-5' strokeWidth={1.7} aria-hidden='true' />
			</span>
			<p className='text-sm text-text-secondary'>{label}</p>
			<p className='mt-1 text-2xl font-semibold tracking-tight tabular-nums'>
				{value}
			</p>
		</div>
	)
}
