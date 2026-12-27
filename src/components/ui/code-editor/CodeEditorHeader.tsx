import { CodeXml, Copy } from 'lucide-react'

import { cn, copyToClipboard } from '@/utils'

import { Button } from '../button'

interface ICodeEditorHeaderProps {
	id: string
	label: string
	value: string
	maxLength?: number
	showCopy: boolean
	readOnly: boolean
	disabled?: boolean
}

export function CodeEditorHeader({
	id,
	label,
	value,
	maxLength,
	showCopy,
	readOnly,
	disabled
}: ICodeEditorHeaderProps) {
	const onCopy = () => copyToClipboard(value)

	return (
		<div
			className={cn(
				'flex items-center justify-between gap-2 border-b border-border bg-surface px-3',
				showCopy ? 'py-1' : 'py-2.5'
			)}
		>
			<label
				htmlFor={id}
				className='flex items-center gap-2 text-xs font-medium text-text-secondary'
			>
				<CodeXml
					className='size-4 text-primary'
					strokeWidth={1.7}
					aria-hidden='true'
				/>
				{label}
			</label>
			<div className='flex items-center gap-2'>
				{(!readOnly || maxLength !== undefined) && (
					<span className='text-[10px] tabular-nums text-text-muted'>
						{value.length.toLocaleString('en-US')}
						{maxLength !== undefined &&
							` / ${maxLength.toLocaleString('en-US')}`}
					</span>
				)}
				{showCopy && (
					<Button
						variant='ghost'
						size='sm'
						onClick={onCopy}
						disabled={disabled}
					>
						<Copy className='size-3.5' strokeWidth={1.7} aria-hidden='true' />
						Copy code
					</Button>
				)}
			</div>
		</div>
	)
}
