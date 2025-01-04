import { ApiService, API_SUCCESS } from '@baazi-games/js-api-services'
import { API_PATH, API_OK } from '@poker-shots/constants'
import { config } from '@poker-shots/config'
import { getQueryString } from '@baazi-games/js-api-services'
import { BaseApiHandler, APIResult } from '@poker-shots/types'

interface StatType {
  gameType: string
}

export interface StatsData {
  kind: string
  data: any
}

export class GetStats implements BaseApiHandler {
  /**
   * Function to invoke GET API to get stats depending on the game type
   */

  formatQueryString = (queryString: string) => {
    const pairs = queryString.split('&')

    let gameType = ''
    const otherQueries: string[] = []

    pairs.forEach((pair) => {
      if (pair.startsWith('gameType=')) {
        gameType = pair.split('=')[1]
      } else {
        otherQueries.push(pair)
      }
    })

    const rest = otherQueries.join('&')

    return {
      gameType,
      rest
    }
  }

  async invoke(payload: StatType): Promise<APIResult> {
    const queryString = getQueryString(payload)
    const { gameType, rest } = this.formatQueryString(queryString)
    try {
      const result = await ApiService.getInstance().get(`${API_PATH.GET_STATS}${gameType}?${rest}`, {
        baseURL: config.API_BASE_URL,
        transformResponse: this.transformResponse
      })

      const { data = {}, kind = '' } = result
      if (kind === API_OK) {
        return { kind, data: data?.data }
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
      ApiService.getInstance().logInfo(`GET Stats API Data error: ${e}`)
    }
    return { kind: 'error', data: {} }
  }
}
