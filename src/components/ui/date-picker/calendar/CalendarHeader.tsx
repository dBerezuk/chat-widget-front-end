import type { Dayjs } from 'dayjs'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { Button } from '../../button'
import type { TCalendarView } from '../date-picker.types'

interface ICalendarHeaderProps {
	date: Dayjs
	view: TCalendarView
	yearStart: number
	onView: (view: TCalendarView) => void
	onNavigate: (direction: number) => void
}

export function CalendarHeader({
	date,
	view,
	yearStart,
	onView,
	onNavigate
}: ICalendarHeaderProps) {
	return (
		<div className='flex items-center justify-between gap-1'>
			<Button
				variant='ghost'
				size='sm'
				className='size-8 p-0'
				aria-label='Previous period'
				onClick={() => onNavigate(-1)}
			>
				<ChevronLeft className='size-4' />
			</Button>
			<div className='flex items-center gap-0.5' aria-live='polite'>
				{view === 'years' ? (
					<span className='text-sm font-medium'>
						{yearStart} – {yearStart + 11}
					</span>
				) : (
					<>
						<Button
							variant='ghost'
							size='sm'
							isActive={view === 'months'}
							onClick={() => onView(view === 'months' ? 'days' : 'months')}
							className='text-sm text-text-primary'
						>
							{date.format('MMMM')}
						</Button>
						<Button
							variant='ghost'
							size='sm'
							onClick={() => onView('years')}
							className='text-sm text-text-primary'
						>
							{date.year()}
						</Button>
					</>
				)}
			</div>
			<Button
				variant='ghost'
				size='sm'
				className='size-8 p-0'
				aria-label='Next period'
				onClick={() => onNavigate(1)}
			>
				<ChevronRight className='size-4' />
			</Button>
		</div>
	)
}
