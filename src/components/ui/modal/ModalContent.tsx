'use client'

import { type ReactNode, type Ref, useId } from 'react'
import { createPortal } from 'react-dom'

import { cn } from '@/utils'

import { ModalHeader } from './ModalHeader'
import { useModal } from './useModal'

interface IModalContentProps {
	ref?: Ref<HTMLDivElement>
	isOpen: boolean
	onClose: () => void
	title: string
	description?: string
	icon?: ReactNode
	children: ReactNode
	className?: string
}

export function ModalContent({
	ref,
	isOpen,
	onClose,
	title,
	description,
	icon,
	children,
	className
}: IModalContentProps) {
	const id = useId()
	const { modalRef } = useModal(isOpen, onClose)

	return createPortal(
		<div
			ref={modalRef}
			data-open={isOpen}
			className='modal-transition fixed inset-0 z-50 items-center justify-center bg-text-primary/25 p-4 backdrop-blur-[3px] dark:bg-overlay'
		>
			<div
				ref={ref}
				role='dialog'
				aria-modal='true'
				aria-labelledby={`${id}-title`}
				aria-describedby={description ? `${id}-description` : undefined}
				tabIndex={-1}
				className={cn(
					'relative isolate max-h-[calc(100svh-2rem)] w-full max-w-xl overflow-y-auto rounded-3xl border border-surface bg-surface text-text-primary shadow-2xl shadow-text-primary/20 outline-none',
					className
				)}
			>
				<div
					aria-hidden='true'
					className='pointer-events-none absolute inset-x-0 top-0 -z-10 h-56 bg-linear-to-b from-primary-soft via-primary-soft/50 to-surface'
				>
					<div className='absolute -top-16 left-1/2 h-40 w-72 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl' />
				</div>

				<ModalHeader
					id={id}
					title={title}
					description={description}
					icon={icon}
					onClose={onClose}
				/>

				<div className='px-7 pt-8 pb-8 sm:px-10 sm:pt-9 sm:pb-10'>
					{children}
				</div>
			</div>
		</div>,
		document.body
	)
}
