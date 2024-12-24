import { ApiService } from '@baazi-games/js-api-services'
import { config } from '@poker-shots/config'
import { API_PATH } from '@poker-shots/constants'
import { modifyCardsValue } from '../../utils/replayer.utils'
import { APIResult, BaseApiHandler } from '@poker-shots/types'

export class GetHandHistory implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch hand history
   */
  async invoke(payload): Promise<APIResult> {

    const response = await ApiService.getInstance().post(API_PATH.HAND_HISTORY, payload, {
      baseURL: config.API_BASE_URL,
      transformResponse: this.transformResponse
    })

    const { data = [], kind = '' } = response

    return { kind: kind, msg: data.data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const result: any = {
      hands: [],
      totalRecords: 0,
      blinds: null,
      buyIn: null,
      gameType: null,
      miniGamesTypeId: null,
      tableId: null,
      startDateTime: null,
      tournamentName: null,
      winLoss: null,
      rank: null,
      tourTypeId: null,
      bigBlind: null,
      smallBlind: null,
      tableRit: false,
      gameName: '',
      gameVariant: '',
      tournamentId: null
    }
    if (response?.data) {
      const tournamentDetail = response.data.tournament_detail
      if (tournamentDetail) {
        result.blinds = tournamentDetail.blinds
        result.buyIn = tournamentDetail.buy_in
        result.gameType = tournamentDetail.game_type
        result.miniGamesTypeId = tournamentDetail.minigames_type_id
        result.startDateTime = tournamentDetail.start_datetime
        result.tournamentName = tournamentDetail.tournament_name
        result.winLoss = tournamentDetail.win_loss
        result.tourTypeId = tournamentDetail.tour_type_id
        result.rank = tournamentDetail.rank
        result.gameName = tournamentDetail.game_name
        result.tableId = tournamentDetail.table_id
        result.gameVariant = tournamentDetail.game_variant
      }
      if (tournamentDetail.tournament_id) {
        result.tournamentId = tournamentDetail.tournament_id
      }

      const [smallBlind, bigBlind] = (result.blinds || '').toString().split('/')

      result.totalRecords = response.data.total_records || 0
      result.smallBlind = smallBlind
      result.bigBlind = bigBlind
      result.hands = response.data.hands_list.map((hand) => {
        result.tableRit = hand.table_rit
        return {
          blinds: response.data.tournament_detail?.blinds,
          bigBlind: hand.big_blind || bigBlind,
          smallBlind: hand.small_blind || smallBlind,
          ante: hand.ante ?? 0,
          handId: hand.hand_id,
          startDateTime: hand.start_datetime,
          tableRit: hand.table_rit,
          winLoss: hand.win_loss,
          playerCards: modifyCardsValue(hand.player_cards),
          tableCards: modifyCardsValue(hand.table_cards),
          tableRitCards: modifyCardsValue(hand.table_rit_cards),
          evUsed: hand?.ev_used || false,
          splashDropped: hand?.splash_dropped || false,
          megaSplashDropped: hand?.mega_splash_dropped || false,
          splashAmount: hand?.splash_amount || 0,
          isDoubleBoard: hand?.is_double_board || false,
          isBombPot: hand?.is_bomb_pot || false,
          doubleBoardCards: modifyCardsValue(hand.double_board_cards || []),
          bombAnte: hand?.bomb_ante || 0
        }
      })
    }
    return result
  }
}
