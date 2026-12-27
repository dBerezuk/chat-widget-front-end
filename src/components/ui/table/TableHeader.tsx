import { cn } from '@/utils'

import { Skeleton } from '../skeleton'

import { TABLE_VARIANTS } from './table.data'
import type { ITableColumn, TTableVariant } from './table.types'

interface ITableHeaderProps<T> {
	columns: ITableColumn<T>[]
	variant: TTableVariant
	isLoading: boolean
}

export function TableHeader<T>({
	columns,
	variant,
	isLoading
}: ITableHeaderProps<T>) {
	const styles = TABLE_VARIANTS[variant]
	const showSkeleton = isLoading && variant === 'compact'

	return (
		<thead className={styles.head}>
			<tr className={styles.headerRow}>
				{columns.map(({ key, title, className, align }) => (
					<th
						key={key}
						scope='col'
						className={cn(
							styles.headerCell,
							className,
							align === 'right' && 'text-right'
						)}
					>
						{variant === 'compact' ? (
							<div className='relative inline-block'>
								<span className={showSkeleton ? 'invisible' : undefined}>
									{title}
								</span>
								{showSkeleton && (
									<Skeleton className='absolute top-1/2 left-0 h-3 w-full -translate-y-1/2' />
								)}
							</div>
						) : (
							title
						)}
					</th>
				))}
			</tr>
		</thead>
	)
}
