import { cn } from '@/utils'

import { TABLE_VARIANTS } from './table.data'
import type { ITableColumn, TTableVariant } from './table.types'

interface ITableRowProps<T> {
	row: T
	columns: ITableColumn<T>[]
	variant: TTableVariant
}

export function TableRow<T>({ row, columns, variant }: ITableRowProps<T>) {
	const styles = TABLE_VARIANTS[variant]

	return (
		<tr className={styles.row}>
			{columns.map(column => (
				<td
					key={column.key}
					className={cn(
						styles.cell,
						column.className,
						column.cellClassName,
						column.align === 'right' && 'text-right'
					)}
				>
					{column.render(row)}
				</td>
			))}
		</tr>
	)
}
