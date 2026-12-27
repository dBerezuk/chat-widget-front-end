export type TCodeTokenKind =
	| 'comment'
	| 'string'
	| 'color'
	| 'number'
	| 'selector'
	| 'property'
	| 'punctuation'
	| 'tag'
	| 'attribute'

export interface ICodeToken {
	value: string
	index: number
	kind: TCodeTokenKind
}
