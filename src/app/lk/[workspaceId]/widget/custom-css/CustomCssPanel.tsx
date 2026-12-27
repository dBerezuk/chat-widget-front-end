import { useId, useRef } from 'react'
import { useController, useFormContext } from 'react-hook-form'

import type { ICodeEditorHandle } from '@/components/ui'
import { CodeEditor, ErrorMessage, Heading } from '@/components/ui'
import { MAX_WIDGET_CSS_LENGTH } from '@/constants'
import type { TWidgetCustomizerForm } from '@/schemas'

import { CssSelectorPanel } from './CssSelectorPanel'

export function CustomCssPanel() {
	const id = useId()
	const editorRef = useRef<ICodeEditorHandle>(null)

	const { control } = useFormContext<TWidgetCustomizerForm>()

	const {
		field: { ref, value, onChange, onBlur, name, disabled },
		fieldState: { error }
	} = useController({ control, name: 'settings.customCss' })

	return (
		<div className='space-y-5'>
			<Heading
				title='Custom CSS'
				description='Fine-tune individual widget elements with your own styles.'
			/>
			<div className='space-y-2'>
				<CodeEditor
					id={id}
					ref={ref}
					editorRef={editorRef}
					value={value}
					onChange={onChange}
					onBlur={onBlur}
					name={name}
					disabled={disabled}
					label='CSS editor'
					language='css'
					placeholder='/* Write your CSS here */'
					maxLength={MAX_WIDGET_CSS_LENGTH}
					isInvalid={!!error}
					aria-describedby={`${id}-hint${error ? ` ${id}-error` : ''}`}
				/>
				<ErrorMessage id={`${id}-error`} message={error?.message} />
				<p id={`${id}-hint`} className='text-xs leading-5 text-text-muted'>
					Tab to indent. Esc, then Tab to leave the editor.
				</p>
			</div>
			<CssSelectorPanel
				value={value}
				onInsert={selector => editorRef.current?.insertBlock(selector)}
			/>
			<p className='border-t border-border pt-4 text-xs leading-5 text-text-muted'>
				Use flat CSS rules for the widget. External resources, at-rules and CSS
				escapes are not supported.
			</p>
		</div>
	)
}
