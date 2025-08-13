import { UserCardsType } from '../../screens/preflop-range/components'

export interface IPreflopComparisionCardProps {
  comparisonData: {
    userCards: UserCardsType
    top10PlayersCards: UserCardsType
  }
  onMoreDetailsClick: () => void
}

export interface IComparisonColumn {
  key: string
  title: string
}