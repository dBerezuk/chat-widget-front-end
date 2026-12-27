import { WEEK_DAYS } from '@/constants'

import { isDateDisabled } from '../date-picker.util'

import type { ICalendarDaysProps } from './calendar.types'
import { CalendarDay } from './CalendarDay'
import { useCalendarDays } from './hooks'

export function CalendarDays(props: ICalendarDaysProps) {
	const { date, today, selected, min, max, onSelect } = props
	const { ref, weeks } = useCalendarDays(props)

	return (
		<table
			ref={ref}
			role='grid'
			aria-label={date.format('MMMM YYYY')}
			className='w-full table-fixed border-separate border-spacing-y-0.5 text-center'
		>
			<thead>
				<tr>
					{WEEK_DAYS.map(day => (
						<th
							key={day.value}
							scope='col'
							aria-label={day.label}
							className='h-7 text-xs font-medium text-text-muted'
						>
							{day.shortLabel.slice(0, 2)}
						</th>
					))}
				</tr>
			</thead>
			<tbody>
				{weeks.map((days, week) => (
					<tr key={week}>
						{days.map(day => (
							<CalendarDay
								key={day.format('YYYY-MM-DD')}
								day={day}
								date={date}
								isSelected={selected?.isSame(day, 'day') ?? false}
								isToday={today.isSame(day, 'day')}
								disabled={isDateDisabled(day, min, max)}
								onSelect={onSelect}
							/>
						))}
					</tr>
				))}
			</tbody>
		</table>
	)
}
