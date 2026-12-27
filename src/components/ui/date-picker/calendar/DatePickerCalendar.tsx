import { Button } from '../../button'

import type { IDatePickerCalendarProps } from './calendar.types'
import { CalendarDays } from './CalendarDays'
import { CalendarHeader } from './CalendarHeader'
import { CalendarOptions } from './CalendarOptions'
import { useDatePickerCalendar } from './hooks'

export function DatePickerCalendar(props: IDatePickerCalendarProps) {
	const {
		date,
		today,
		selected,
		minDate,
		maxDate,
		view,
		yearStart,
		options,
		optionValue,
		isTodayDisabled,
		setView,
		onNavigateDay,
		onNavigatePeriod,
		onSelectDay,
		onSelectOption,
		onSelectToday
	} = useDatePickerCalendar(props)

	return (
		<div className='space-y-2'>
			<CalendarHeader
				date={date}
				view={view}
				yearStart={yearStart}
				onView={setView}
				onNavigate={onNavigatePeriod}
			/>
			{view === 'days' ? (
				<CalendarDays
					date={date}
					today={today}
					selected={selected}
					min={minDate}
					max={maxDate}
					onNavigate={onNavigateDay}
					onSelect={onSelectDay}
				/>
			) : (
				<CalendarOptions
					key={view}
					options={options}
					value={optionValue}
					onSelect={onSelectOption}
				/>
			)}
			<div className='border-t border-border pt-2'>
				<Button
					variant='ghost'
					size='sm'
					className='w-full text-primary'
					disabled={isTodayDisabled}
					onClick={onSelectToday}
				>
					Today
				</Button>
			</div>
		</div>
	)
}
