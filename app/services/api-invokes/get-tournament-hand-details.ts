
import { ApiService, API_SUCCESS } from '@baazi-games/js-api-services'
import { config } from '@poker-shots/config'
import { API_PATH } from '@poker-shots/constants'
import { APIResult, BaseApiHandler } from '@poker-shots/types'

export class GetTournamentHandDetails implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch tournament hand details
   */
  async invoke(payload): Promise<APIResult> {
    const response = await ApiService.getInstance().post(API_PATH.GET_TOURNAMENT_HAND_DETAIL, payload, {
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
