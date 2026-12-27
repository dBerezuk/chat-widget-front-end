import { Skeleton } from '@/components/ui'

import { AcceptInvitationSkeleton } from './accept-invitation'

export function InvitationSkeleton() {
	return (
		<section
			aria-busy='true'
			aria-label='Loading invitation'
			className='w-full max-w-[420px] rounded-2xl border border-border/80 bg-surface p-5 shadow-xl shadow-text-primary/5 sm:p-6'
		>
			<div className="mb-5 text-center after:mt-5 after:block after:h-[0.5px] after:bg-linear-to-r after:from-transparent after:via-border-strong/50 after:to-transparent after:content-['']">
				<Skeleton className='mx-auto mb-3 size-12 rounded-xl' />
				<Skeleton className='mx-auto h-8 w-60 max-w-full' />
				<div className='mt-2 flex h-5 items-center justify-center'>
					<Skeleton className='h-3.5 w-64 max-w-full' />
				</div>
			</div>
			<AcceptInvitationSkeleton />
			<div className='mx-auto mt-4 flex h-5 w-fit items-center'>
				<Skeleton className='h-3.5 w-34' />
			</div>
		</section>
	)
}
