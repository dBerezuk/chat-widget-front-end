interface ITypingIndicatorProps {
	label: string
}

export function TypingIndicator({ label }: ITypingIndicatorProps) {
	return (
		<span role='status' className='inline-flex min-w-0 items-center gap-1.5'>
			<span className='truncate'>{label}</span>
			<span aria-hidden='true' className='flex shrink-0 items-center gap-0.5'>
				<span className='size-1 rounded-full bg-current motion-safe:animate-bounce' />
				<span className='size-1 rounded-full bg-current motion-safe:animate-bounce motion-safe:[animation-delay:120ms]' />
				<span className='size-1 rounded-full bg-current motion-safe:animate-bounce motion-safe:[animation-delay:240ms]' />
			</span>
		</span>
	)
}
