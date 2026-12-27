import { cn } from '@/utils'

import { Skeleton } from '../skeleton'

import type { ITableColumn, TTableVariant } from './table.types'

interface ITableSkeletonProps<T> {
	columns: ITableColumn<T>[]
	variant: TTableVariant
}

export function TableSkeleton<T>({ columns, variant }: ITableSkeletonProps<T>) {
	const isCompact = variant === 'compact'

	return (
		<>
			{Array.from({ length: isCompact ? 3 : 5 }, (_, row) => (
				<tr
					key={row}
					className={isCompact ? undefined : 'h-20'}
					aria-hidden='true'
				>
					{columns.map(column => (
						<td
							key={column.key}
							className={
								isCompact
									? cn('py-3', column.className, column.cellClassName)
									: 'px-5 py-4'
							}
						>
							{column.skeleton ?? (
								<Skeleton
									className={cn(
										'h-4 w-28 max-w-full',
										isCompact && column.align === 'right' && 'ml-auto w-3'
									)}
								/>
							)}
						</td>
					))}
				</tr>
			))}
		</>
	)
}
