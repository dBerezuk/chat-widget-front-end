import { useImperativeHandle } from 'react'

import { cn } from '@/utils'

import type { ICodeEditorProps } from './code-editor.types'
import { CodeEditorLineNumbers } from './CodeEditorLineNumbers'
import { CodeHighlight } from './highlight'
import { useCodeEditor } from './hooks'

const CODE_TEXT_CLASS =
	'font-mono text-xs leading-6 tracking-normal [font-variant-ligatures:none] [tab-size:2]'

export function CodeEditorBody({
	value,
	onChange: onValueChange,
	ref: inputRef,
	editorRef,
	language = 'text',
	maxLength,
	isInvalid,
	readOnly,
	...props
}: Omit<ICodeEditorProps, 'label' | 'showCopy'>) {
	const {
		ref,
		mirrorRef,
		gutterRef,
		activeNumber,
		insertBlock,
		onChange,
		onSelect,
		onScroll
	} = useCodeEditor(onValueChange, maxLength)

	const lineCount = value.split('\n').length

	useImperativeHandle(editorRef, () => ({ insertBlock }))

	return (
		<div
			className={cn(
				'grid grid-cols-[auto_minmax(0,1fr)]',
				readOnly ? 'max-h-72' : 'h-72'
			)}
		>
			<CodeEditorLineNumbers
				gutterRef={gutterRef}
				lineCount={lineCount}
				activeNumber={Math.min(activeNumber, lineCount)}
				className={cn(CODE_TEXT_CLASS, readOnly && 'pb-6')}
			/>
			<div className='relative min-w-0 overflow-hidden'>
				<div
					aria-hidden='true'
					className='pointer-events-none absolute inset-0 overflow-hidden forced-colors:hidden'
				>
					<pre
						ref={mirrorRef}
						className={cn(
							'w-max min-w-full py-3 pr-3 pl-1.5 whitespace-pre text-text-primary',
							CODE_TEXT_CLASS
						)}
					>
						<CodeHighlight value={value} language={language} />
					</pre>
				</div>
				<textarea
					{...props}
					ref={node => {
						ref.current = node

						if (typeof inputRef === 'function') return inputRef(node)
						if (inputRef) inputRef.current = node
					}}
					value={value}
					readOnly={readOnly}
					aria-invalid={isInvalid}
					spellCheck={false}
					autoCapitalize='off'
					autoCorrect='off'
					wrap='off'
					maxLength={maxLength}
					onSelect={onSelect}
					onChange={onChange}
					onScroll={onScroll}
					className={cn(
						'absolute inset-0 size-full resize-none overflow-auto bg-transparent py-3 pr-3 pl-1.5 whitespace-pre text-transparent caret-text-primary outline-none placeholder:text-text-muted selection:bg-primary/25 forced-colors:text-[CanvasText]',
						CODE_TEXT_CLASS
					)}
				/>
			</div>
		</div>
	)
}
