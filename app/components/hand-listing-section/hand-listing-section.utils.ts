import { transformCardMapping } from '@poker-shots/utils'
import { HandRecord } from './hand-listing-section.props'

export const transformHandData = (item: HandRecord) => ({
  sessionId: item._source.session_id,
  handId: String(item._source?.hand_id),
  startDateTime: item._source?.hand_start_time,
  playerCards: transformCardMapping(item._source?.player_cards),
  tableCards: transformCardMapping(item._source?.community_cards),
  tableRitCards: transformCardMapping(item._source?.community_cards_rit),
  tableRit2Cards: transformCardMapping(item._source?.community_cards_rit2),
  doubleBoardCards: [],
  winLoss: item._source?.profit_loss,
  bigBlind: item._source?.big_blind,
  splashAmount: item._source?.splash_amount,
  megaSplashDropped: item._source?.mega_splash_dropped,
  bombAnte: item._source?.bomb_ante,
  isHandTagged: item._source?.is_hand_tagged,
  isBombPot: item._source?.is_bomb_pod,
  is_tournament: item._source?.is_tournament,
  profit_loss_bb: item._source?.profit_loss_bb,
  hand_features: item._source?.hand_features
})
