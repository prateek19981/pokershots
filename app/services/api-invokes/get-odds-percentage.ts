import { ApiService } from '@baazi-games/js-api-services'
import { config } from '@poker-shots/config'
import { API_OK, API_PATH, API_SUCCESS } from '@poker-shots/constants'
import { BaseApiHandler, APIResult } from '@poker-shots/types'

export class GetOddsPercentage implements BaseApiHandler {
  /**
   * Function to invoke POST API for getting the odds percentage.
   */

  async invoke(payload): Promise<APIResult> {
    try {
      const response = await ApiService.getInstance().post(API_PATH.GET_ODDS, payload, {
        baseURL: config.API_BASE_URL,
        transformResponse: this.transformResponse
      })

      const { data = {}, kind = '' } = response

      if (kind === API_OK) {
        return { kind, data: data?.data }
      } else {
        return { kind: 'error', msg: 'Invalid response kind' }
      }
    } catch (e) {
      console.log('Get Odds Percentage error: ', e)
      return {
        kind: 'error',
        msg: 'Something went wrong'
      }
    }
  }

  transformResponse = (res: any) => {
    try {
      if (res.status === API_SUCCESS && res?.response?.data) {
        const response = res.response.data
        return { kind: 'ok', data: response }
      }
    } catch (e) {
      ApiService.getInstance().logInfo(`Get ODDS API error: ${e}`)
    }
    return { kind: 'error', data: null }
  }
}
