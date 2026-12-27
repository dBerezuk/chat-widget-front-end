import { ButtonSkeleton, Skeleton } from '@/components/ui'

import { CHAT_LANGUAGES } from './language.data'

export function LanguageSettingsSkeleton() {
	return (
		<div
			role='status'
			aria-label='Loading language settings'
			className='space-y-6'
		>
			<div className='max-w-md'>
				<div>
					<Skeleton className='mb-1.5 h-4 w-28' />
					<div className='space-y-3'>
						{CHAT_LANGUAGES.map(language => (
							<div
								key={language.value}
								className='flex items-center gap-3 rounded-xl border border-border px-4 py-3'
							>
								<Skeleton className='size-5 shrink-0 rounded-md' />
								<div className='flex-1'>
									<Skeleton className='h-4 w-24' />
								</div>
								<Skeleton className='h-4 w-4' />
							</div>
						))}
					</div>
				</div>
			</div>
			<div className='border-t border-border pt-6'>
				<ButtonSkeleton>Save changes</ButtonSkeleton>
			</div>
		</div>
	)
}
