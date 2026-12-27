export function PreviewWebsite() {
	return (
		<div
			aria-hidden='true'
			className='pointer-events-none absolute inset-0 overflow-hidden select-none'
		>
			<div className='flex h-14 items-center justify-between gap-4 border-b border-border px-5'>
				<span className='h-5 w-20 max-w-[30%] shrink-0 rounded-md bg-border' />
				<div className='flex min-w-0 items-center gap-2'>
					<span className='h-2.5 w-12 min-w-0 rounded-full bg-border' />
					<span className='h-2.5 w-12 min-w-0 rounded-full bg-border' />
					<span className='h-7 w-16 min-w-0 rounded-lg bg-surface-hover' />
				</div>
			</div>

			<div className='space-y-7 px-5 py-6'>
				<div className='grid min-h-56 grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-center gap-4 rounded-xl bg-surface-hover/70 p-5'>
					<div className='min-w-0 space-y-3'>
						<div className='h-2.5 w-16 max-w-full rounded-full bg-border' />
						<div className='h-6 w-4/5 rounded-md bg-border' />
						<div className='h-6 w-3/5 rounded-md bg-border' />
						<div className='space-y-2 pt-1'>
							<div className='h-2.5 w-full rounded-full bg-border/75' />
							<div className='h-2.5 w-4/5 rounded-full bg-border/75' />
						</div>
						<div className='h-8 w-24 max-w-full rounded-lg bg-border' />
					</div>

					<div className='h-40 min-w-0 rounded-xl bg-border/70' />
				</div>

				<div>
					<div className='mb-4 h-4 w-32 max-w-full rounded-md bg-border' />
					<div className='grid grid-cols-3 gap-3'>
						{[0, 1, 2].map(card => (
							<div
								key={card}
								className='min-w-0 space-y-3 rounded-xl border border-border p-2.5'
							>
								<div className='h-28 rounded-lg bg-surface-hover' />
								<div className='h-3 w-3/4 rounded-full bg-border' />
								<div className='h-2.5 w-1/2 rounded-full bg-border/70' />
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}
