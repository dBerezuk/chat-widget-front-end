import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export interface ITab<T extends string = string> {
	value: T
	label: string
	icon?: LucideIcon
}

export interface ITabsProps<T extends string> {
	items: readonly ITab<T>[]
	value: T
	onChange: (value: T) => void
	label: string
	listClassName?: string
	panelClassName?: string
	children: ReactNode
}

export type TTabsSkeletonProps = Pick<
	ITabsProps<string>,
	'items' | 'listClassName' | 'panelClassName' | 'children'
>
