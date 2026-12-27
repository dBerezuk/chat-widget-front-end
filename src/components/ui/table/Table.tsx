import { cn } from '@/utils'

import { Skeleton } from '../skeleton'

import { TABLE_VARIANTS } from './table.data'
import type { ITableProps } from './table.types'
import { TableEmpty } from './TableEmpty'
import { TableHeader } from './TableHeader'
import { TableRow } from './TableRow'
import { TableSkeleton } from './TableSkeleton'

export function Table<T>({
	caption,
	columns,
	data,
	getRowKey,
	variant = 'default',
	title,
	actions,
	isLoading = false,
	emptyTitle = 'No records yet',
	emptyDescription = 'Records will appear here once added.',
	className,
	tableClassName
}: ITableProps<T>) {
	const styles = TABLE_VARIANTS[variant]
	const isCompact = variant === 'compact'

	return (
		<div className={cn(styles.container, className)}>
			{(title || actions) && (
				<div className='mb-4 flex min-h-6 items-center justify-between gap-3'>
					{title &&
						(isLoading ? (
							<Skeleton className='h-4 w-fit max-w-full font-semibold'>
								<span className='invisible'>{title}</span>
							</Skeleton>
						) : (
							<h2 className='font-semibold'>{title}</h2>
						))}
					{actions}
				</div>
			)}
			{isCompact && !isLoading && !data.length ? (
				<p className='py-8 text-center text-sm text-text-muted'>{emptyTitle}</p>
			) : (
				<div className='overflow-x-auto'>
					<table
						className={cn(styles.table, tableClassName)}
						aria-busy={isLoading}
					>
						<caption className='sr-only'>{caption}</caption>
						<TableHeader
							columns={columns}
							variant={variant}
							isLoading={isLoading}
						/>
						<tbody className='divide-y divide-border/70'>
							{isLoading ? (
								<TableSkeleton columns={columns} variant={variant} />
							) : data.length ? (
								data.map(row => (
									<TableRow
										key={getRowKey(row)}
										row={row}
										columns={columns}
										variant={variant}
									/>
								))
							) : (
								<TableEmpty
									columnCount={columns.length}
									title={emptyTitle}
									description={emptyDescription}
								/>
							)}
						</tbody>
					</table>
				</div>
			)}
		</div>
	)
}
