import { MessageCircle } from 'lucide-react'
import { type CSSProperties, useId } from 'react'

import { Field } from '@/components/ui'

import type { TAccentColor } from './appearance.data'

interface IColorThemeCardProps {
	color: TAccentColor
	isSelected: boolean
	onChange: (color: TAccentColor['value']) => void
}

export function ColorThemeCard({
	color,
	isSelected,
	onChange
}: IColorThemeCardProps) {
	const titleId = useId()
	const descriptionId = useId()

	return (
		<label
			style={{ '--accent': color.color } as CSSProperties}
			className='group cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-colors has-checked:border-(--accent) has-focus-visible:ring-2 has-focus-visible:ring-(--accent)/30 hover:border-(--accent)/60 motion-reduce:transition-none'
		>
			<div
				aria-hidden='true'
				className='relative overflow-hidden border-b border-border/60 bg-(--accent)/5 px-5 pt-5 pb-4'
			>
				<span className='absolute -top-10 -right-5 size-32 rounded-full border-[18px] border-(--accent)/10' />
				<span className='absolute bottom-0 -left-5 size-16 rounded-full bg-(--accent)/10 blur-xl' />
				<div className='relative mx-auto max-w-56 rounded-xl border border-border/70 bg-surface/90 p-3 shadow-sm'>
					<div className='mb-3 flex items-center gap-2 border-b border-border/60 pb-2.5'>
						<span className='flex size-6 items-center justify-center rounded-lg bg-(--accent)/10 text-(--accent)'>
							<MessageCircle className='size-3.5' strokeWidth={1.7} />
						</span>
						<span className='h-1.5 w-14 rounded-full bg-text-primary/60' />
						<span className='ml-auto size-1.5 rounded-full bg-(--accent)' />
					</div>
					<div className='mr-7 space-y-1.5 rounded-lg rounded-bl-sm bg-surface-hover p-2.5'>
						<span className='block h-1 w-4/5 rounded-full bg-text-muted/30' />
						<span className='block h-1 w-1/2 rounded-full bg-text-muted/20' />
					</div>
					<div className='mt-2 ml-8 space-y-1.5 rounded-lg rounded-br-sm bg-(--accent)/15 p-2.5'>
						<span className='block h-1 w-4/5 rounded-full bg-(--accent)/70' />
						<span className='block h-1 w-3/5 rounded-full bg-(--accent)/40' />
					</div>
				</div>
			</div>

			<div className='flex items-start gap-3 p-4'>
				<span
					aria-hidden='true'
					className='mt-1 size-3 shrink-0 rounded-full bg-(--accent) ring-4 ring-(--accent)/10'
				/>
				<div className='min-w-0 flex-1'>
					<p id={titleId} className='text-sm font-medium'>
						{color.name}
					</p>
					<p
						id={descriptionId}
						className='mt-1 text-xs leading-5 text-text-secondary'
					>
						{color.description}
					</p>
				</div>
				<Field
					type='radio'
					name='accent-color'
					value={color.value}
					checked={isSelected}
					onChange={() => onChange(color.value)}
					aria-labelledby={titleId}
					aria-describedby={descriptionId}
					wrapperClassName='flex shrink-0'
					className='checked:border-(--accent)/50 checked:bg-(--accent)/10'
				/>
			</div>
		</label>
	)
}
