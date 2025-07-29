import { ApiService, API_SUCCESS, getQueryString } from '@baazi-games/js-api-services'
import { config } from '@poker-shots/config'
import { API_PATH } from '@poker-shots/constants'
import { APIResult, BaseApiHandler } from '@poker-shots/types'
import { transformCardMapping } from '@poker-shots/utils'

export class GetAnalyzedTaggedHands implements BaseApiHandler {
  /**
   * Function to invoke POST API to edit user tag
   */
  async invoke(payload): Promise<APIResult> {
    const queryString = getQueryString(payload)
    const response = await ApiService.getInstance().get(`${API_PATH.GET_ANALYZED_TAGGED_HANDS}?${queryString}`, {
      baseURL: config.API_BASE_URL,
      transformResponse: this.transformResponse
    })

    const { data = [], kind = '' } = response

    return { kind: kind, msg: data.data }
  }

  transformResponse = (res) => {
    try {
      if (res.status === API_SUCCESS && res?.response?.data) {
        const response = res.response.data
        const filteredRecords = response?.records?.map((item) => ({
          handId: item?.hand_id || '',
          sessionId: item?.session_id || '',
          startDateTime: item?.hand_start_time || '',
          playerCards: transformCardMapping(item?.player_cards) || [],
          tableCards: transformCardMapping(item?.community_cards) || [],
          tableRitCards: transformCardMapping(item?.community_cards_rit) || [],
          tableRit2Cards: transformCardMapping(item?.community_cards_rit2) || [],
          doubleBoardCards: transformCardMapping(item?.community_cards_doubleboard) || [],
          winLoss: item?.profit_loss || 0,
          bigBlind: item?.big_blind || 0,
          smallBlind: item?.small_blind || 0,
          splashAmount: item?.splash_drop_amount || 0,
          megaSplashDropped: item?.is_mega_splash || false,
          bombAnte: item?.ante || 0,
          isBombPot: item?.is_bombpot || false,
          isHandTagged: item?.is_hand_tagged || false,
          profit_loss_bb: item?.profit_loss_bb || 0,
          totalPots: item?.total_pot || 0,
          total_pot_bb: item?.total_pot_bb || 0,
          winnerArray: item?.winnerArray || []
        }))

        const filteredAggregatedData = {
          number_of_hands: response.aggregatedData?.noOfHands?.value || 0,
          win_rate: response.aggregatedData?.winRate?.value || 0,
          win_percentage: response.aggregatedData?.win_percentage?.value || 0,
          lost_percentage: response.aggregatedData?.lost_percentage?.value || 0,
          win_amount: response.aggregatedData?.win_amount?.value || 0
        }

        return {
          kind: 'ok',
          data: { aggregatedData: filteredAggregatedData, records: filteredRecords, nextOffset: response.nextOffset }
        }
      }
    } catch (e) {
      ApiService.getInstance().logInfo(`EDIT user tags API error: ${e}`)
    }
    return null
  }
}
