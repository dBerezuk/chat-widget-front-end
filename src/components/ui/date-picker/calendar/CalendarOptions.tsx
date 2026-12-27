import { Button } from '../../button'

import { useCalendarOptionsFocus } from './hooks'

interface ICalendarOption {
	label: string
	value: number
	disabled: boolean
}

interface ICalendarOptionsProps {
	options: ICalendarOption[]
	value: number
	onSelect: (value: number) => void
}

export function CalendarOptions({
	options,
	value,
	onSelect
}: ICalendarOptionsProps) {
	const ref = useCalendarOptionsFocus()

	return (
		<div
			ref={ref}
			className='grid h-[237px] grid-cols-3 grid-rows-4 gap-2 py-1'
		>
			{options.map(option => (
				<Button
					key={option.value}
					variant='ghost'
					size='sm'
					isActive={value === option.value}
					disabled={option.disabled}
					aria-pressed={value === option.value}
					onClick={() => onSelect(option.value)}
					className='text-sm'
				>
					{option.label}
				</Button>
			))}
		</div>
	)
}
