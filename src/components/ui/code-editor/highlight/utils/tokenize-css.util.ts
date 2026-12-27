import { CSS_EDITOR_TOKEN_REGEX } from '@/constants'

import type { ICodeToken, TCodeTokenKind } from '../highlight.types'

const CSS_TOKEN_KINDS: TCodeTokenKind[] = [
	'comment',
	'string',
	'color',
	'number',
	'selector',
	'property',
	'punctuation'
]

export const tokenizeCss = (value: string) => {
	const tokens: ICodeToken[] = []

	for (const match of value.matchAll(CSS_EDITOR_TOKEN_REGEX)) {
		const [token, ...groups] = match
		const index = match.index ?? 0
		const kind = CSS_TOKEN_KINDS[groups.findIndex(group => group !== undefined)]

		if (!kind) continue

		if (
			kind === 'property' &&
			!value
				.slice(index + token.length)
				.trimStart()
				.startsWith(':')
		)
			continue

		tokens.push({ value: token, index, kind })
	}

	return tokens
}
