import { atom } from 'jotai'

import type { TRealtimeSocket } from '@/api'

export const chatSocketAtom = atom<TRealtimeSocket | null>(null)
