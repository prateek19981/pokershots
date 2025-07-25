import { EMPTY_STATES, GAME_TYPE } from './cash-section.constants'
import { ToggleConstants } from './use-poker-shot-summary-filter'

export const getIsPlayerDataEmpty = (playerData) => {
  const { sessionCount } = playerData || {}
  return sessionCount === 0 || sessionCount === 'undefined' || sessionCount === null
}

export const getIsPlayerDataEmptyForTournament = (playerData) => {
  const { total_tournament_played } = playerData || {}
  return total_tournament_played === 0 || total_tournament_played === 'undefined' || total_tournament_played === null
}

export const getLastWeekSelection = (filterType) => {
  if (filterType === ToggleConstants.weekly) {
    return ToggleConstants.last_week
  } else if (filterType === ToggleConstants.monthly) {
    return ToggleConstants.last_month
  } else {
    return ToggleConstants.last_week
  }
}

export const getCurrentGameType = (isTournament) => (isTournament ? GAME_TYPE.TOUR : GAME_TYPE.CASH)

export const getIsSelectedFilterLastWeek = (lastSectionFilter) => lastSectionFilter.filterType === ToggleConstants.last_week

export const getVisibleBanners = (playerData) =>
  (playerData?.bannerVisible && Object.keys(playerData?.bannerVisible).filter((key) => playerData?.bannerVisible[key])) || []

export const getSelectedSection = (item, section) => item.type === section

export const getEmptyStateIcon = (isTournament) => (!isTournament ? EMPTY_STATES.CASH_EMPTY : EMPTY_STATES.TOURNAMENT_EMPTY)

export const getSubMessage = (isTournament) =>
  isTournament ? 'Join a tournament to see your progress here' : 'Play your first session to start tracking your journey'

export const getMessage = (isTournament) => (isTournament ? 'No Tournament sessions recorded yet' : 'No Cash Game sessions recorded yet')
