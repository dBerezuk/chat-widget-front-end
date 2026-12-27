import type { Key, ReactNode } from 'react'

export type TTableVariant = 'default' | 'compact'

export interface ITableColumn<T> {
	key: string
	title: string
	render(row: T): ReactNode
	className?: string
	cellClassName?: string
	align?: 'left' | 'right'
	skeleton?: ReactNode
}

export interface ITableProps<T> {
	caption: string
	columns: ITableColumn<T>[]
	data: T[]
	getRowKey: (row: T) => Key
	variant?: TTableVariant
	title?: string
	actions?: ReactNode
	isLoading?: boolean
	emptyTitle?: string
	emptyDescription?: string
	className?: string
	tableClassName?: string
}
