import { ApiService, API_SUCCESS } from '@baazi-games/js-api-services'
import { config } from '@poker-shots/config'
import { API_PATH } from '@poker-shots/constants'
import { BaseApiHandler, APIResult } from '@poker-shots/types'

export class GetOpponentStats implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch opponent stats
   */
  async invoke(payload): Promise<APIResult> {
    const response = await ApiService.getInstance().post(API_PATH.GET_OPPONENT_STATS, payload, {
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
        const opponentUserIds: number[] = []
        if (response?.[0]?.message) return { kind: 'ok', data: [] }
        const updatedResponse = response.map((data) => {
          opponentUserIds.push(data?.opponent_user_id)
          return {
            numberOfHands: data.number_of_hands || 0,
            handsWon: data.total_hands_win_percent || 0,
            opponentUserName: data.opponent_user_name || 'Opponent',
            opponentUserId: data?.opponent_user_id,
            opponentUserAvatar: data.opponent_user_avatar || 1,
            winRate: data.win_rate || '0',
            isAggressive: data.is_aggressive || false,
            isPassive: data.is_passive || false,
            stats: {
              vpip: data.opponent_lifetime_stat?.vpip || 0,
              pfr: data.opponent_lifetime_stat?.pfr || 0,
              wsd: data.opponent_lifetime_stat?.wsd || 0
            }
          }
        })
        return { kind: 'ok', data: { chartData: updatedResponse, opponentUserIds } }
      }
    } catch (e) {
      ApiService.getInstance().logInfo(`GET Opponent stats API error: ${e}`)
    }
    return null
  }
}
