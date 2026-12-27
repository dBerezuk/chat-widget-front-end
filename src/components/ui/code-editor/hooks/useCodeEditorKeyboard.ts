import { type RefObject, useRef } from 'react'

import { CSS_EDITOR_INDENT_REGEX } from '@/constants'
import { useKeyboard } from '@/hooks'

type TReplaceText = (
	start: number,
	end: number,
	text: string,
	caret: number
) => void

export function useCodeEditorKeyboard(
	ref: RefObject<HTMLTextAreaElement | null>,
	replaceText: TReplaceText,
	updateActiveNumber: (editor: HTMLTextAreaElement) => void
) {
	const tabMovesFocus = useRef(false)

	const onTab = (event: KeyboardEvent) => {
		const editor = ref.current
		const movesFocus = event.shiftKey || tabMovesFocus.current
		tabMovesFocus.current = false

		if (!editor || movesFocus) return false

		const { selectionStart: start, selectionEnd: end } = editor

		replaceText(start, end, '  ', start + 2)
	}

	const onOpenBlock = () => {
		const editor = ref.current
		if (!editor) return false

		const { selectionStart: start, selectionEnd: end, value } = editor
		const selected = value.slice(start, end)

		replaceText(start, end, `{${selected}}`, start + 1 + selected.length)
	}

	const onCloseBlock = () => {
		const editor = ref.current

		if (!editor) return false

		const { selectionStart: start, selectionEnd: end, value } = editor
		if (start !== end || !value.slice(end).startsWith('}')) return false

		editor.setSelectionRange(start + 1, start + 1)
		updateActiveNumber(editor)
	}

	const onNewLine = () => {
		const editor = ref.current

		if (!editor) return false

		const { selectionStart: start, selectionEnd: end, value } = editor

		const before = value.slice(0, start)
		const after = value.slice(end)
		const line = before.slice(before.lastIndexOf('\n') + 1)
		const indent = line.match(CSS_EDITOR_INDENT_REGEX)?.[0] ?? ''
		const opensBlock = line.trimEnd().endsWith('{')
		const nextLine = `\n${indent}${opensBlock ? '  ' : ''}`
		const closingLine = opensBlock && after.startsWith('}') ? `\n${indent}` : ''

		replaceText(start, end, nextLine + closingLine, start + nextLine.length)
	}

	const shouldHandle = (event: KeyboardEvent) => {
		const editor = ref.current

		if (!editor || editor.readOnly || editor.matches(':disabled')) return false

		if (event.key !== 'Tab' && event.key !== 'Escape')
			tabMovesFocus.current = false

		return true
	}

	useKeyboard(
		{
			Escape: () => {
				tabMovesFocus.current = true
			},
			Tab: onTab,
			'{': onOpenBlock,
			'}': onCloseBlock,
			Enter: onNewLine
		},
		ref,
		true,
		shouldHandle
	)
}
