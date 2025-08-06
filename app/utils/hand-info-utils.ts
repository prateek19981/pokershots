import { transformCardMapping } from './poker-game-utils'

export const getPlayerCards = ({playerCards, winnerArray, isRivalHand}: {playerCards: any; winnerArray: any; isRivalHand: boolean}  ) => {
  if (isRivalHand) {
    const topWinner = winnerArray?.[0] || {}
    const winnerCards = topWinner?.player_cards || []
    const winnerCardsMapping = transformCardMapping(winnerCards) || []
    return winnerCardsMapping
  }
  return playerCards
}