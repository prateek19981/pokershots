export const duration = [
  {
    title: 'Duration',
    key: 'duration',
    type: 'single',
    layout: 'simple',
    options: [
      { id: 'today', label: 'Today' },
      { id: 'yesterday', label: 'Yesterday' },
      { id: 'last_week', label: 'Last 7 days' },
      { id: 'custom', label: 'Custom' }
    ]
  }
]

export const multiFilter = [
  {
    title: 'Format',
    key: 'format',
    type: 'multi',
    layout: 'panel',
    options: [
      { id: 'holdem', label: 'Holdem' },
      { id: '6plo', label: '6 PLO' },
      { id: '5plo', label: '5 PLO' },
      { id: '4plo', label: '4 PLO' }
    ]
  },
  {
    title: 'Stakes',
    key: 'stakes',
    type: 'single',
    layout: 'panel',
    options: [
      { id: 'low', label: 'Low' },
      { id: 'mid', label: 'Mid' },
      { id: 'high', label: 'High' }
    ]
  }

]