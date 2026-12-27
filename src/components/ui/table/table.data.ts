import type { TTableVariant } from './table.types'

export const TABLE_VARIANTS = {
	default: {
		container:
			'min-h-[436px] overflow-hidden rounded-2xl border border-border bg-surface shadow-sm shadow-text-primary/[0.02]',
		table: 'w-full min-w-[640px] table-fixed border-collapse text-left text-sm',
		head: 'bg-surface-hover/60',
		headerCell:
			'h-9 px-5 align-middle text-[11px] leading-none font-medium tracking-wide text-text-muted uppercase',
		headerRow: '',
		row: 'h-20 transition-colors hover:bg-surface-hover/40 motion-reduce:transition-none',
		cell: 'px-5 py-4 align-middle text-text-secondary'
	},
	compact: {
		container:
			'min-w-0 rounded-xl border border-border bg-background/45 p-4 sm:p-5',
		table: 'w-full min-w-[440px] table-fixed text-left text-sm',
		head: 'text-xs text-text-muted',
		headerCell: 'pb-3 font-medium whitespace-nowrap',
		headerRow: 'border-b border-border',
		row: '',
		cell: 'py-3'
	}
} satisfies Record<TTableVariant, Record<string, string>>
