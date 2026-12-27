import type { IColorHsv, IColorRgb } from './color-picker.types'

export const clampColor = (value: number, min = 0, max = 1) =>
	Math.min(max, Math.max(min, value))

export function hexToRgb(hex: string): IColorRgb {
	return {
		r: parseInt(hex.slice(1, 3), 16),
		g: parseInt(hex.slice(3, 5), 16),
		b: parseInt(hex.slice(5, 7), 16)
	}
}

export function rgbToHex({ r, g, b }: IColorRgb) {
	return `#${[r, g, b]
		.map(value =>
			Math.round(clampColor(value, 0, 255))
				.toString(16)
				.padStart(2, '0')
		)
		.join('')}`
}

export function hexToHsv(hex: string): IColorHsv {
	const rgb = hexToRgb(hex)

	const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(value => value / 255)
	const max = Math.max(r, g, b)
	const min = Math.min(r, g, b)
	const delta = max - min
	let hue = 0

	if (delta !== 0) {
		switch (max) {
			case r:
				hue = (g - b) / delta
				break
			case g:
				hue = (b - r) / delta + 2
				break
			default:
				hue = (r - g) / delta + 4
		}
	}

	return { h: (hue * 60 + 360) % 360, s: max === 0 ? 0 : delta / max, v: max }
}

export function hsvToHex({ h, s, v }: IColorHsv) {
	const chroma = v * s
	const sector = (h % 360) / 60
	const x = chroma * (1 - Math.abs((sector % 2) - 1))
	const [r, g, b] = [
		[chroma, x, 0],
		[x, chroma, 0],
		[0, chroma, x],
		[0, x, chroma],
		[x, 0, chroma],
		[chroma, 0, x]
	][Math.floor(sector)]
	const offset = v - chroma

	return rgbToHex({
		r: (r + offset) * 255,
		g: (g + offset) * 255,
		b: (b + offset) * 255
	})
}
