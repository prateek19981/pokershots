import { ApiService, API_SUCCESS } from '@baazi-games/js-api-services'
import { config } from '@poker-shots/config'
import { API_PATH } from '@poker-shots/constants'
import { APIResult, BaseApiHandler } from '@poker-shots/types'

export class GetReplayerInfo implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch hand replayer data
   */
  async invoke(payload): Promise<APIResult> {
    const response = await ApiService.getInstance().post(API_PATH.HAND_REPLAYER, payload, {
      baseURL: config.API_BASE_URL,
      transformResponse: this.transformResponse
    })

    const { data = [], kind = '' } = response

    return { kind: kind, msg: data.data }
  }

  transformResponse = (res) => {
    try {
      if (res.status === API_SUCCESS && res?.response?.data) {
        const response = res.response.data?.[0]

        const { is_rit, table_card, table_card_rit } = response.hand_detail
        const updatedResponse = {
          ...response,
          player_cards: response?.player_cards || [],
          table_cards: table_card,
          table_rit: is_rit,
          table_rit_cards: table_card_rit
        }
        return { kind: 'ok', data: updatedResponse }
      }
    } catch (e) {
      ApiService.getInstance().logInfo(`GET hand replayer info API error: ${e}`)
    }
    return null
  }
}
