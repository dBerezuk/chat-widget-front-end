import type { Dayjs } from 'dayjs'

import { cn } from '@/utils'

interface ICalendarDayProps {
	day: Dayjs
	date: Dayjs
	isSelected: boolean
	isToday: boolean
	disabled: boolean
	onSelect: (day: Dayjs) => void
}

export function CalendarDay({
	day,
	date,
	isSelected,
	isToday,
	disabled,
	onSelect
}: ICalendarDayProps) {
	return (
		<td aria-selected={isSelected} className='p-0'>
			<button
				type='button'
				disabled={disabled}
				tabIndex={date.isSame(day, 'day') ? 0 : -1}
				aria-label={day.format('dddd, MMMM D, YYYY')}
				aria-current={isToday ? 'date' : undefined}
				onClick={() => onSelect(day)}
				className={cn(
					'mx-auto flex size-8 cursor-pointer items-center justify-center rounded-lg text-xs tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:cursor-not-allowed disabled:opacity-30 motion-reduce:transition-none',
					isSelected
						? 'bg-primary-soft font-semibold text-primary'
						: 'hover:bg-surface-hover',
					!isSelected && !day.isSame(date, 'month') && 'text-text-muted/60',
					!isSelected &&
						isToday &&
						'ring-1 ring-inset ring-primary/50 text-primary'
				)}
			>
				{day.date()}
			</button>
		</td>
	)
}
