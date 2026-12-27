import type { ReactNode } from 'react'

interface IFieldChoiceCardProps {
	label?: string
	children: ReactNode
}

export function FieldChoiceCard({ label, children }: IFieldChoiceCardProps) {
	return (
		<label className='flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-border bg-surface px-2 py-3 text-text-secondary transition-colors has-checked:border-primary/50 has-checked:bg-primary-soft/50 has-checked:text-primary has-disabled:cursor-not-allowed hover:border-border-strong motion-reduce:transition-none'>
			{children}
			{label && <span className='text-xs font-medium'>{label}</span>}
		</label>
	)
}
