import { ApiService, API_SUCCESS } from '@baazi-games/js-api-services'
import { API_PATH, API_OK } from '@poker-shots/constants'
import { config } from '@poker-shots/config'
import { getQueryString } from '@baazi-games/js-api-services'
import { BaseApiHandler, APIResult } from '@poker-shots/types'

interface StatType {
  gameType: string
}

export class GetOFPStats implements BaseApiHandler {
  /**
   * Function to invoke GET API to get OFP stats depending on the game type
   */
  async invoke(payload: StatType): Promise<APIResult> {
    const queryString = getQueryString(payload)
    console.log('query String', queryString)
    try {
      const result = await ApiService.getInstance().get(`${API_PATH.GET_OFP_STATS}?${queryString}`, {
        baseURL: config.API_BASE_URL,
        transformResponse: this.transformResponse
      })

      const { data = {}, kind = '' } = result
      if (kind === API_OK) {
        return { kind, msg: data }
      } else {
        return { kind: 'error', msg: 'Invalid response kind' }
      }
    } catch (e) {
      console.log('GET Stats API error: ', e)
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
      ApiService.getInstance().logInfo(`GET  OFP Stats API Data error: ${e}`)
    }
    return { kind: 'error', data: {} }
  }
}
