import Image from 'next/image'

import { Link } from '@/components/ui'
import { PAGES } from '@/config/pages.config'

interface ILogoProps {
	href?: string
	'aria-label'?: string
}

export function Logo({
	href = PAGES.home,
	'aria-label': ariaLabel = 'Chat Widget'
}: ILogoProps) {
	return (
		<Link
			href={href}
			aria-label={ariaLabel}
			className='min-h-11 gap-2.5 text-text-primary hover:no-underline'
		>
			<Image
				src='/logo-icon.svg'
				alt=''
				width={38}
				height={36}
				preload
				className='h-9 w-auto shrink-0'
			/>

			<span className='text-xl font-medium tracking-tight'>chat widget</span>
		</Link>
	)
}
