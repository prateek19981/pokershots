import { ApiService, API_SUCCESS } from '@baazi-games/js-api-services'
import { config } from '@poker-shots/config'
import { API_PATH } from '@poker-shots/constants'
import { BaseApiHandler, APIResult } from '@poker-shots/types'

export class GetOpponentOverallStats implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch opponent overall stats
   */
  async invoke(payload): Promise<APIResult> {
    const response = await ApiService.getInstance().post(API_PATH.GET_OPPONENT_OVERALL_STATS, payload, {
      baseURL: config.API_BASE_URL,
      transformResponse: this.transformResponse
    })

    const { data = [], kind = '' } = response
    console.log({ response })

    return { kind: kind, msg: data.data }
  }

  transformResponse = (res) => {
    try {
      if (res.status === API_SUCCESS && res?.response?.data) {
        console.log({ res })
        const response = res.response.data[0]
        const updatedResponse = {
          numberOfHands: response.hands_played || '-',
          winningAmount: response.total_won || '-',
          winningAndLosingHands: `${response.winning_hands_percent || 0}% /  ${response.losing_hands_percent || 0}%`,
          winRate: response.win_rate || '0'
        }
        return { kind: 'ok', data: updatedResponse }
      }
    } catch (e) {
      ApiService.getInstance().logInfo(`GET opponent overall stats API error: ${e}`)
    }
    return null
  }
}
