import type { RefObject } from 'react'

import { cn } from '@/utils'

interface ICodeEditorLineNumbersProps {
	gutterRef: RefObject<HTMLPreElement | null>
	lineCount: number
	activeNumber: number
	className: string
}

export function CodeEditorLineNumbers({
	gutterRef,
	lineCount,
	activeNumber,
	className
}: ICodeEditorLineNumbersProps) {
	const lineNumbers = Array.from({ length: lineCount }, (_, index) => index + 1)

	return (
		<div
			aria-hidden='true'
			className='min-w-8 overflow-hidden text-right text-text-muted select-none'
		>
			<pre ref={gutterRef} className={cn('px-1.5 py-3', className)}>
				{lineNumbers.map(number => (
					<span
						key={number}
						className={cn('block', number === activeNumber && 'text-primary')}
					>
						{number}
					</span>
				))}
			</pre>
		</div>
	)
}
