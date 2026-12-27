import type { ReactNode } from 'react'

import type { ICodeEditorProps } from '../code-editor.types'

import type { TCodeTokenKind } from './highlight.types'
import { tokenizeCode } from './utils'

const TOKEN_COLORS: Record<TCodeTokenKind, string> = {
	comment: 'text-text-muted',
	string: 'text-emerald-700 dark:text-emerald-300',
	color: 'text-orange-700 dark:text-orange-300',
	number: 'text-orange-700 dark:text-orange-300',
	selector: 'text-violet-700 dark:text-violet-300',
	property: 'text-primary',
	punctuation: 'text-text-secondary',
	tag: 'text-primary',
	attribute: 'text-violet-700 dark:text-violet-300'
}

type TCodeHighlightProps = Pick<ICodeEditorProps, 'value' | 'language'>

export function CodeHighlight({ value, language }: TCodeHighlightProps) {
	const tokens = tokenizeCode(value, language)

	const content: ReactNode[] = []
	let offset = 0

	for (const token of tokens) {
		if (token.index > offset) content.push(value.slice(offset, token.index))

		content.push(
			<span key={token.index} className={TOKEN_COLORS[token.kind]}>
				{token.value}
			</span>
		)

		offset = token.index + token.value.length
	}

	return (
		<>
			{content}
			{value.slice(offset)}{' '}
		</>
	)
}
