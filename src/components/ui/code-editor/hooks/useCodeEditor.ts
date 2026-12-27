import type { ChangeEvent, SyntheticEvent, UIEvent } from 'react'
import { useRef, useState } from 'react'

import { useCodeEditorKeyboard } from './useCodeEditorKeyboard'

export function useCodeEditor(
	onValueChange?: (value: string) => void,
	maxLength?: number
) {
	const ref = useRef<HTMLTextAreaElement>(null)
	const mirrorRef = useRef<HTMLPreElement>(null)
	const gutterRef = useRef<HTMLPreElement>(null)

	const [activeNumber, setActiveNumber] = useState(1)

	const updateActiveNumber = (editor: HTMLTextAreaElement) => {
		setActiveNumber(
			editor.value.slice(0, editor.selectionStart).split('\n').length
		)
	}

	const replaceText = (
		start: number,
		end: number,
		text: string,
		caret: number
	) => {
		const editor = ref.current

		if (
			!editor ||
			!onValueChange ||
			editor.matches(':disabled') ||
			editor.readOnly
		)
			return
		if (
			maxLength !== undefined &&
			editor.value.length - (end - start) + text.length > maxLength
		)
			return

		editor.focus()

		editor.value = editor.value.slice(0, start) + text + editor.value.slice(end)
		onValueChange(editor.value)
		editor.setSelectionRange(caret, caret)

		updateActiveNumber(editor)
	}

	const insertBlock = (header: string) => {
		const editor = ref.current

		if (!editor) return

		const end = editor.value.length
		const separator = end ? (editor.value.endsWith('\n') ? '\n' : '\n\n') : ''
		const opening = `${separator}${header} {\n  `

		replaceText(end, end, `${opening}\n}`, end + opening.length)
		editor.scrollTop = editor.scrollHeight
	}

	const onChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
		onValueChange?.(event.currentTarget.value)
		updateActiveNumber(event.currentTarget)
	}

	const onSelect = (event: SyntheticEvent<HTMLTextAreaElement>) => {
		updateActiveNumber(event.currentTarget)
	}

	const onScroll = (event: UIEvent<HTMLTextAreaElement>) => {
		const { scrollTop, scrollLeft } = event.currentTarget

		if (gutterRef.current)
			gutterRef.current.style.transform = `translateY(${-scrollTop}px)`

		if (mirrorRef.current)
			mirrorRef.current.style.transform = `translate(${-scrollLeft}px, ${-scrollTop}px)`
	}

	useCodeEditorKeyboard(ref, replaceText, updateActiveNumber)

	return {
		ref,
		mirrorRef,
		gutterRef,
		activeNumber,
		insertBlock,
		onChange,
		onSelect,
		onScroll
	}
}
