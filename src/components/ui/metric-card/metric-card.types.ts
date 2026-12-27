import type { LucideIcon } from 'lucide-react'

export interface IMetricCardProps {
	label: string
	value: string | number
	icon: LucideIcon
	variant?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
	className?: string
}
