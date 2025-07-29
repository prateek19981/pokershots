import { HandData } from '../hand-listing-item/hand-listing-item.types'

export interface HandInfoHeaderProps {
  handData: HandData
  selectedGameType: string
  onBookmarkClick: () => void
  isTagBookmarked: boolean
}