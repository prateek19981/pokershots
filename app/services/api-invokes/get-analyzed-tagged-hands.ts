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
          handId: item.hand_id,
          startDateTime: item.hand_start_time,
          playerCards: transformCardMapping(item.player_cards) || [],
          tableCards: transformCardMapping(item.community_cards) || [],
          tableRitCards: transformCardMapping(item.community_cards_rit) || [],
          doubleBoardCards: transformCardMapping(item.community_cards_doubleboard) || [],
          winLoss: item.profit_loss,
          bigBlind: item.big_blind,
          smallBlind: item.small_blind,
          splashAmount: item.splash_drop_amount,
          megaSplashDropped: item.is_mega_splash,
          bombAnte: item.ante,
          isBombPot: item.is_bombpot
        }))
        return { kind: 'ok', data: { records: filteredRecords, nextOffset: response.nextOffset } }
      }
    } catch (e) {
      ApiService.getInstance().logInfo(`EDIT user tags API error: ${e}`)
    }
    return null
  }
}
