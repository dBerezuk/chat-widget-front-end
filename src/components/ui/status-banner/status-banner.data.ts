import { CircleAlert, Construction, SearchX, ShieldAlert } from 'lucide-react'

export const STATUS_BANNER_VARIANTS = {
	forbidden: {
		icon: ShieldAlert,
		title: 'Oops! Access denied',
		description: 'You do not have permission to access this resource.'
	},
	'not-found': {
		icon: SearchX,
		title: 'Not found',
		description: 'The requested resource could not be found.'
	},
	error: {
		icon: CircleAlert,
		title: 'Something went wrong',
		description: 'Unable to load the requested information.'
	},
	'under-development': {
		icon: Construction,
		title: 'Coming soon',
		description: 'This page is currently under development.'
	}
}
