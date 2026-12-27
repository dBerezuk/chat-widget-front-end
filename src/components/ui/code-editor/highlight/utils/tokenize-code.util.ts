import type { ICodeEditorProps } from '../../code-editor.types'

import { tokenizeCss } from './tokenize-css.util'
import { tokenizeHtml } from './tokenize-html.util'

export const tokenizeCode = (
	value: string,
	language: ICodeEditorProps['language']
) => {
	switch (language) {
		case 'css':
			return tokenizeCss(value)
		case 'html':
			return tokenizeHtml(value)
		default:
			return []
	}
}
