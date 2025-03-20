export enum SortByEnum {
  TIME_ASCENDING = 'Time: Oldest to latest',
  TIME_DESCENDING = 'Time: Latest to oldest',
  PRIZE_LOW_TO_HIGH = 'Winnings: Min to Max',
  PRIZE_HIGH_TO_LOW = 'Winnings: Max to Min',
}

export const gameTypeFilterValues = [
  { key: 'gameTypeTexas', title: 'Holdem' },
  { key: 'gameTypeSixPlo', title: '6 PLO' },
  { key: 'gameTypeFivePlo', title: '5 PLO' },
  { key: 'gameTypeFourPlo', title: '4 PLO' },
  { key: 'gameTypeSuperHoldem', title: 'Super Holdem' }
]

export const sortByValues = [
  { label: 'Lastest to oldest', value: SortByEnum.TIME_DESCENDING },
  { label: 'Oldest to latest', value: SortByEnum.TIME_ASCENDING },
  { label: 'Winnings: Max to Min', value: SortByEnum.PRIZE_HIGH_TO_LOW },
  { label: 'Winnings Min to Max', value: SortByEnum.PRIZE_LOW_TO_HIGH }
]
export const filterOptions = ['Sort By', 'Format', 'Stakes']

export const buyInFilterValues = [
  { key: 'stakeLow', title: 'Low' },
  { key: 'stakeMid', title: 'Mid' },
  { key: 'stakeHigh', title: 'High' }
]
