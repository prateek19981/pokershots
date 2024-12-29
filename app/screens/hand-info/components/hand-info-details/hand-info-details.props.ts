export interface ThemeColor {
  width?: number
  backgroundColor?: string
  color: string
}

export const HAND_INFO_FILTER_OPTIONS = {
  preflop: { name: 'preFlop', label: 'Pre-Flop' },
  flop: { name: 'flop', label: 'Flop' },
  turn: { name: 'turn', label: 'Turn' },
  river: { name: 'river', label: 'River' },
  overview: { name: 'overview', label: 'Overview' }
}
