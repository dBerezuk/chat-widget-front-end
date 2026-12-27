export function formatDuration(seconds: number) {
	const total = Math.max(0, Math.round(seconds))
	const days = Math.floor(total / 86400)
	const hours = Math.floor((total % 86400) / 3600)
	const minutes = Math.floor((total % 3600) / 60)
	const remainder = total % 60

	if (days) return `${days}d ${hours}h`
	if (hours) return `${hours}h ${minutes}m`
	if (minutes) return `${minutes}m ${remainder}s`

	return `${remainder}s`
}
