import { useState } from 'react'

import { getValidHexColor } from '@/utils'

import type { IColorHsv, IColorRgb } from './color-picker.types'
import {
	clampColor,
	hexToHsv,
	hexToRgb,
	hsvToHex,
	rgbToHex
} from './color-picker.utils'

export function useColorPicker(
	value: string,
	onChange: (value: string) => void
) {
	const color = getValidHexColor(value).toLowerCase()

	const [selection, setSelection] = useState(() => ({
		hex: color,
		hsv: hexToHsv(color)
	}))

	const hsv = selection.hex === color ? selection.hsv : hexToHsv(color)
	const rgb = hexToRgb(color)

	const onChangeHsv = (next: IColorHsv) => {
		const hex = hsvToHex(next)

		setSelection({ hex, hsv: next })
		onChange(hex)
	}

	const onChangeRgb = (channel: keyof IColorRgb, value: number) => {
		if (!Number.isFinite(value)) return

		const next = hexToHsv(
			rgbToHex({ ...rgb, [channel]: clampColor(value, 0, 255) })
		)

		onChangeHsv({ ...next, h: next.s === 0 ? hsv.h : next.h })
	}

	return { color, hsv, rgb, onChangeHsv, onChangeRgb }
}
