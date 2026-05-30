import type { Preset } from './types'

export const DEFAULT_ADMIN_PIN = '0000'

export const DEFAULT_PRESETS: Preset[] = [
  {
    id: 'easy-7-full',
    name: 'かんたん',
    targetSeconds: 7,
    visibleUntilSeconds: 7,
    firstPrizeError: 0.1,
    secondPrizeError: 0.3,
    themeColor: '#2f80ed',
  },
  {
    id: 'normal-7-three',
    name: 'ふつう',
    targetSeconds: 7,
    visibleUntilSeconds: 3,
    firstPrizeError: 0.2,
    secondPrizeError: 0.4,
    themeColor: '#ff5a5f',
  },
  {
    id: 'hard-7-three',
    name: 'むずかしい',
    targetSeconds: 7,
    visibleUntilSeconds: 3,
    firstPrizeError: 0.1,
    secondPrizeError: 0.3,
    themeColor: '#9b51e0',
  },
]
