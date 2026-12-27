import { X } from 'lucide-react'
import type { ReactNode } from 'react'

import { Button } from '../button'

interface IModalHeaderProps {
	id: string
	title: string
	description?: string
	icon?: ReactNode
	onClose: () => void
}

export function ModalHeader({
	id,
	title,
	description,
	icon,
	onClose
}: IModalHeaderProps) {
	return (
		<header className='relative px-7 pt-12 text-center sm:px-10'>
			<Button
				variant='secondary-circle'
				onClick={onClose}
				aria-label='Close modal'
				className='absolute top-4 right-4'
			>
				<X className='size-[18px]' strokeWidth={1.7} aria-hidden='true' />
			</Button>

			{icon && (
				<div
					aria-hidden='true'
					className='relative isolate mx-auto mb-8 size-24 before:absolute before:inset-0 before:-z-10 before:-rotate-12 before:rounded-3xl before:border before:border-primary/10 before:bg-surface/60'
				>
					<div className='flex size-full items-center justify-center rounded-3xl border border-surface bg-linear-to-br from-surface to-primary-soft text-primary shadow-xl shadow-primary/15 ring-1 ring-primary/5'>
						{icon}
					</div>
				</div>
			)}

			<h2
				id={`${id}-title`}
				className='text-2xl font-semibold tracking-tight text-balance'
			>
				{title}
			</h2>

			{description && (
				<p
					id={`${id}-description`}
					className='mx-auto mt-3 max-w-sm text-sm leading-relaxed text-pretty text-text-secondary'
				>
					{description}
				</p>
			)}
		</header>
	)
}
