import type { ComponentPropsWithRef, Ref } from 'react'

export interface ICodeEditorHandle {
	insertBlock: (header: string) => void
}

export interface ICodeEditorProps extends Pick<
	ComponentPropsWithRef<'textarea'>,
	| 'id'
	| 'name'
	| 'ref'
	| 'onBlur'
	| 'placeholder'
	| 'maxLength'
	| 'disabled'
	| 'readOnly'
	| 'aria-describedby'
> {
	value: string
	onChange?: (value: string) => void
	label?: string
	language?: 'css' | 'html' | 'text'
	showCopy?: boolean
	isInvalid?: boolean
	editorRef?: Ref<ICodeEditorHandle>
}
