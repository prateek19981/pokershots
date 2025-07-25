import { EMPTY_STATES, GAME_TYPE } from './cash-section.constants'
import { ToggleConstants } from './use-poker-shot-summary-filter'

export const getIsPlayerDataEmpty = (playerData) => {
  const { sessionCount } = playerData || {}
  const isSessionCountZero = sessionCount === 0
  const isSessionCountUndefined = sessionCount === 'undefined'
  const isSessionCountNull = sessionCount === null
  return isSessionCountZero || isSessionCountUndefined || isSessionCountNull
}

export const getIsPlayerDataEmptyForTournament = (playerData) => {
  const { total_tournament_played } = playerData || {}
  const isTournamentPlayedZero = total_tournament_played === 0
  const isTournamentPlayedUndefined = total_tournament_played === 'undefined'
  const isTournamentPlayedNull = total_tournament_played === null
  return isTournamentPlayedZero || isTournamentPlayedUndefined || isTournamentPlayedNull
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

export const getVisibleBanners = (playerData) => {
  const bannerVisible = playerData?.bannerVisible
  return (bannerVisible && Object.keys(bannerVisible).filter((key) => bannerVisible[key])) || []
}

export const getSelectedSection = (item, section) => item.type === section

export const getEmptyStateIcon = (isTournament) => (!isTournament ? EMPTY_STATES.CASH_EMPTY : EMPTY_STATES.TOURNAMENT_EMPTY)

export const getSubMessage = (isTournament) =>
  isTournament ? 'Join a tournament to see your progress here' : 'Play your first session to start tracking your journey'

export const getMessage = (isTournament) => (isTournament ? 'No Tournament sessions recorded yet' : 'No Cash Game sessions recorded yet')
