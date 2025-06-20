export const getIsPlayerDataEmpty = (playerData) => {
  const { sessionCount} = playerData || {}
  return sessionCount === 0 || sessionCount === 'undefined' || sessionCount === null
}

export const getIsPlayerDataEmptyForTournament = (playerData) => {
  const {total_tournament_played} = playerData || {}
  return total_tournament_played === 0 || total_tournament_played === 'undefined' || total_tournament_played === null
}