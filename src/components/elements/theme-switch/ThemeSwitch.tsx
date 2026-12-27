'use client'

import { Moon, Sun } from 'lucide-react'

import { Switch } from '@/components/ui'

import { useTheme } from './useTheme'

export function ThemeSwitch() {
	const { isDark, onChangeTheme } = useTheme()

	return (
		<Switch
			aria-label='Dark mode'
			checked={isDark}
			onChange={onChangeTheme}
			uncheckedIcon={<Sun className='size-[18px]' strokeWidth={1.7} />}
			checkedIcon={<Moon className='size-[18px]' strokeWidth={1.7} />}
		/>
	)
}
