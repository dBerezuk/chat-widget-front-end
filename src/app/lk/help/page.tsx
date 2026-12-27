import type { Metadata } from 'next'

import { Heading, Link, PageWrapper } from '@/components/ui'
import { PAGES } from '@/config'

export const metadata: Metadata = { title: 'Help & Support' }

export default function HelpPage() {
	return (
		<PageWrapper title='Help & Support'>
			<div className='space-y-6 text-sm leading-6 text-text-secondary'>
				<p>
					Need help using Chat Widget? Find out how to get started, manage your
					workspace and resolve common issues.
				</p>

				<section className='space-y-2'>
					<Heading title='Getting started' className='text-text-primary' />
					<p>
						Create or select a workspace from the sidebar. Open Widget to
						customize your chat and find the installation code for your website.
						Incoming conversations will appear on the Messages page.
					</p>
				</section>

				<section className='space-y-2'>
					<Heading title='Troubleshooting' className='text-text-primary' />
					<p>
						If your widget is not appearing, check that it is enabled, the
						installation code is correct and your website domain is allowed. If
						you cannot access a workspace setting, contact your workspace owner
						or administrator.
					</p>
				</section>

				<section className='space-y-2'>
					<Heading title='Need more help?' className='text-text-primary' />
					<p>
						If you still have a question or encounter an issue, visit our{' '}
						<Link href={PAGES.contact}>contact page</Link> for support details.
					</p>
				</section>
			</div>
		</PageWrapper>
	)
}
