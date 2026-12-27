import { Inbox } from 'lucide-react'

interface ITableEmptyProps {
	columnCount: number
	title: string
	description: string
}

export function TableEmpty({
	columnCount,
	title,
	description
}: ITableEmptyProps) {
	return (
		<tr>
			<td colSpan={columnCount} className='h-[400px] px-6 py-12 text-center'>
				<div className='mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-surface-hover text-text-muted'>
					<Inbox className='size-5' strokeWidth={1.5} aria-hidden='true' />
				</div>

				<p className='font-medium text-text-primary'>{title}</p>
				<p className='mx-auto mt-2 max-w-sm text-sm leading-relaxed text-text-muted'>
					{description}
				</p>
			</td>
		</tr>
	)
}
