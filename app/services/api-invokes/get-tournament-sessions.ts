import { ApiService, API_SUCCESS } from '@baazi-games/js-api-services'
import { config } from '@poker-shots/config'
import { API_PATH } from '@poker-shots/constants'
import { APIResult, BaseApiHandler } from '@poker-shots/types'

interface GetTournamentSessionsPayload {
  start_date: string
  end_date: string
  user_id: number
  from: number
  size: number
  buy_in_range: string[]
  minigames_type_id: string[]
  offset?: number
  limit?: number
}

export class GetTournamentSessions implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch tournament sessions
   */
  async invoke(payload: GetTournamentSessionsPayload): Promise<APIResult> {
    const response = await ApiService.getInstance().post(API_PATH.GET_TOURNAMENT_SESSIONS, payload, {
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
        return { kind: 'ok', data: response }
      }
    } catch (e) {
      ApiService.getInstance().logInfo(`GET Tournament sessions API error: ${e}`)
    }
    return null
  }
}
