import { HTML_EDITOR_TAG_REGEX, HTML_EDITOR_TOKEN_REGEX } from '@/constants'

import type { ICodeToken } from '../highlight.types'

export const tokenizeHtml = (value: string) => {
	const tokens: ICodeToken[] = []

	for (const match of value.matchAll(HTML_EDITOR_TAG_REGEX)) {
		const [tag, comment] = match
		const index = match.index ?? 0

		if (comment) {
			tokens.push({ value: tag, index, kind: 'comment' })

			continue
		}

		for (const tagMatch of tag.matchAll(HTML_EDITOR_TOKEN_REGEX)) {
			const [token, , attributeValue, attribute] = tagMatch

			tokens.push({
				value: token,
				index: index + (tagMatch.index ?? 0),
				kind: attributeValue ? 'string' : attribute ? 'attribute' : 'tag'
			})
		}
	}

	return tokens
}
