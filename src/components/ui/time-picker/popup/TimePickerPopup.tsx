import { Button } from '../../button'

import { HOURS, MINUTES } from './time-picker.data'
import { TimePickerColumn } from './TimePickerColumn'

interface ITimePickerPopupProps {
	id: string
	isOpen: boolean
	labelledBy: string
	value: string
	onChange: (value: string) => void
	onClose: () => void
}

export function TimePickerPopup({
	id,
	isOpen,
	labelledBy,
	value,
	onChange,
	onClose
}: ITimePickerPopupProps) {
	const [hour, minute] = value.split(':')

	return (
		<div
			id={id}
			role='dialog'
			data-open={isOpen}
			inert={!isOpen}
			aria-hidden={!isOpen}
			aria-labelledby={labelledBy}
			className='dropdown-transition absolute top-full left-0 z-40 mt-2 w-full min-w-52 rounded-xl border border-border bg-surface p-3 shadow-xl shadow-text-primary/10'
		>
			<div className='grid grid-cols-2 gap-3'>
				<TimePickerColumn
					label='Hours'
					isOpen={isOpen}
					options={HOURS}
					value={hour}
					onChange={next => onChange(`${next}:${minute}`)}
					autoFocus
				/>
				<TimePickerColumn
					label='Minutes'
					isOpen={isOpen}
					options={MINUTES}
					value={minute}
					onChange={next => onChange(`${hour}:${next}`)}
				/>
			</div>
			<Button variant='secondary' className='mt-3 w-full' onClick={onClose}>
				Done
			</Button>
		</div>
	)
}
