import { HAND_LISTING_SECTION_RIVAL_HANDS_HEADER_COLUMNS, RIVAL_HAND_LISTING_TOURNAMENT_HEADER_COLUMNS } from '../components/rival-hand-listing-section/rival-hand-listing-section.constants'

export const getRivalHandListingColumns = (isTournament: boolean) => isTournament ? RIVAL_HAND_LISTING_TOURNAMENT_HEADER_COLUMNS : HAND_LISTING_SECTION_RIVAL_HANDS_HEADER_COLUMNS