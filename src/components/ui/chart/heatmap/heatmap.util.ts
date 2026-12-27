export function getHeatmapColor(intensity: number) {
	return `color-mix(in srgb, var(--color-primary) ${intensity}%, var(--color-surface-hover))`
}
