'use client'

import dynamic from 'next/dynamic'

import { ThemeSwitchSkeleton } from './ThemeSwitchSkeleton'

export const ThemeSwitch = dynamic(
	() => import('./ThemeSwitch').then(module => module.ThemeSwitch),
	{ ssr: false, loading: ThemeSwitchSkeleton }
)
