import { ApiService, API_SUCCESS } from '@baazi-games/js-api-services'
import { API_PATH, API_OK } from '@poker-shots/constants'
import { config } from '@poker-shots/config'
import { getQueryString } from '@baazi-games/js-api-services'
import { CareerDataProps } from '@poker-shots/utils'
import { APIResult, BaseApiHandler } from '@poker-shots/types'

interface TournamentDataPayload {
  winner_id: string
}

interface TournamentDataResponse {
  kind: string
  data: CareerDataProps
}

export class GetTournamentData implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch winners for a tournament
   */
  async invoke(payload: TournamentDataPayload): Promise<APIResult> {
    const queryString = getQueryString(payload)
    try {
      const result = await ApiService.getInstance().get(
        `${API_PATH.TOURNAMENT_DATA}?${queryString}`,
        {
          baseURL: config.API_BASE_URL,
          transformResponse: this.transformResponse
        }
      )

      const { data = {}, kind = '' } = result
      if (kind === API_OK) {
        return { kind, msg: data }
      } else {
        return { kind: 'error', msg: 'Invalid response kind' }
      }
    } catch (e) {
      console.log('data11', e)
      return { kind: 'error', msg: 'Something went wrong' }
    }
  }
  /** func to transform account-api-invokes response */
  transformResponse = (res: any): TournamentDataResponse => {
    try {
      if (res.status === API_SUCCESS && res?.response?.data) {
        const response = res.response.data
        return { kind: 'ok', data: response }
      }
    } catch (e) {
      ApiService.getInstance().logInfo(`GET Tournament Data API error: ${e}`)
    }
    return { kind: 'error', data: {} }
  }
}