'use client'

import dynamic from 'next/dynamic'
import { type ComponentProps, type ReactNode } from 'react'

import { useOutsideJotai } from '@/hooks'

import { Button, type TButtonProps } from '../button'

import { activeModalIdAtom } from './modal.jotai'

const ModalContent = dynamic(
	async () => (await import('./ModalContent')).ModalContent,
	{ ssr: false }
)

interface IModalProps extends Omit<
	ComponentProps<typeof ModalContent>,
	'ref' | 'isOpen' | 'onClose'
> {
	trigger: ReactNode
	triggerProps?: Omit<
		Extract<TButtonProps, { href?: never }>,
		'children' | 'onClick'
	>
}

export function Modal({ trigger, triggerProps, ...props }: IModalProps) {
	const { ref, isOpen, onOpen, onClose } =
		useOutsideJotai<HTMLDivElement>(activeModalIdAtom)

	return (
		<>
			<Button
				{...triggerProps}
				aria-haspopup='dialog'
				aria-expanded={isOpen}
				onClick={event => {
					event.nativeEvent.stopImmediatePropagation()

					onOpen()
				}}
			>
				{trigger}
			</Button>

			<ModalContent {...props} ref={ref} isOpen={isOpen} onClose={onClose} />
		</>
	)
}
