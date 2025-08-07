import { HandData } from '../hand-listing-item/hand-listing-item.props'

export interface HandInfoHeaderProps {
  handData: HandData
  selectedGameType: string
  onBookmarkClick: () => void
  isTagBookmarked: boolean
  isRivalHand?: boolean
  isTournament?: boolean
  isTagChanged?: boolean
}