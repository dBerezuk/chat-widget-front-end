import { Mail } from 'lucide-react'
import type { Metadata } from 'next'

import { Heading, Link, PageWrapper } from '@/components/ui'

export const metadata: Metadata = { title: 'Contact' }

export default function ContactPage() {
	return (
		<PageWrapper title='Contact'>
			<div className='space-y-6 text-sm leading-6 text-text-secondary'>
				<p>
					Have a question, found a bug or want to share your feedback? We would
					love to hear from you.
				</p>

				<section className='flex items-start gap-3'>
					<div className='flex size-11 shrink-0 items-center justify-center rounded-xl bg-background text-text-secondary'>
						<Mail className='size-5' strokeWidth={1.7} aria-hidden='true' />
					</div>
					<div className='space-y-1'>
						<Heading title='Email' className='text-text-primary' />
						<Link href='mailto:chatwidget@gmail.com'>chatwidget@gmail.com</Link>
					</div>
				</section>

				<section className='space-y-2'>
					<Heading title='Reporting an issue' className='text-text-primary' />
					<p>
						Please include a description of the problem, the affected workspace
						and any relevant screenshots. Do not include passwords or access
						tokens.
					</p>
				</section>
			</div>
		</PageWrapper>
	)
}
