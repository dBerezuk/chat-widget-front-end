import { ExternalLink } from 'lucide-react'

import { CodeEditor, Heading, Link } from '@/components/ui'
import { PAGES } from '@/config/pages.config'

interface IWidgetInstallCodeProps {
	publicKey: string
}

export function WidgetInstallCode({ publicKey }: IWidgetInstallCodeProps) {
	const origin = window.location.origin
	const scriptUrl = `${origin}/widget.js`
	const code = `<script\n  src="${scriptUrl}"\n  data-widget-key="${publicKey}"\n  defer\n></script>`

	return (
		<section className='min-w-0 space-y-3 border-t border-border pt-5'>
			<div>
				<Heading title='Installation code' variant='caption' as='h3' />
				<p className='text-xs leading-5 text-text-muted'>
					Paste the script before the closing{' '}
					<code className='text-text-secondary'>{'</body>'}</code> tag.
				</p>
			</div>
			<CodeEditor label='HTML' language='html' value={code} readOnly showCopy />
			<Link
				href={PAGES.publicWidget(publicKey)}
				target='_blank'
				prefetch={false}
				rel='noopener noreferrer'
				className='ml-auto flex w-fit text-xs'
			>
				Open widget
				<ExternalLink
					className='size-3.5'
					strokeWidth={1.7}
					aria-hidden='true'
				/>
			</Link>
		</section>
	)
}
