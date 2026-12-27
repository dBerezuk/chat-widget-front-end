import type { LucideIcon } from 'lucide-react'

export interface IDropdownOption<T extends string> {
	value: T
	label: string
	icon?: LucideIcon
}

export interface IDropdownPagination {
	hasMore: boolean
	isLoadingMore: boolean
	onLoadMore: () => void
}

export interface IDropdownProps<T extends string> {
	value: T
	options: IDropdownOption<T>[]
	onChange: (value: T) => void
	label: string
	className?: string
	triggerClassName?: string
	variant?: 'default' | 'mini'
	placeholder?: string
	disabled?: boolean
	isLoading?: boolean
	pagination?: IDropdownPagination
}
