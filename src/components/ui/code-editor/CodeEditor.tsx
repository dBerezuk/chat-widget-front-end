'use client'

import { useId } from 'react'

import { cn } from '@/utils'

import type { ICodeEditorProps } from './code-editor.types'
import { CodeEditorBody } from './CodeEditorBody'
import { CodeEditorHeader } from './CodeEditorHeader'

export function CodeEditor({
	id,
	label = 'Code editor',
	maxLength,
	value,
	showCopy = false,
	onChange,
	readOnly = !onChange,
	isInvalid = false,
	ref,
	editorRef,
	...props
}: ICodeEditorProps) {
	const generatedId = useId()
	const inputId = id ?? generatedId

	return (
		<div
			className={cn(
				'min-w-0 overflow-hidden rounded-xl border border-border bg-background focus-within:border-focus focus-within:ring-2 focus-within:ring-focus/15',
				isInvalid && 'border-danger'
			)}
		>
			<CodeEditorHeader
				id={inputId}
				label={label}
				value={value}
				showCopy={showCopy}
				readOnly={readOnly}
				disabled={props.disabled}
				maxLength={maxLength}
			/>
			<CodeEditorBody
				{...props}
				id={inputId}
				ref={ref}
				editorRef={editorRef}
				value={value}
				readOnly={readOnly}
				onChange={onChange}
				maxLength={maxLength}
				isInvalid={isInvalid}
			/>
		</div>
	)
}
