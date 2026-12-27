import { toast } from 'sonner'

export const copyToClipboard = async (
	value: string,
	message = 'Copied to clipboard'
) => {
	try {
		await navigator.clipboard.writeText(value)
		toast.success(message)
	} catch {
		toast.error('Could not copy to clipboard')
	}
}
