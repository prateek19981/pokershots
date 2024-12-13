import { ApiService, API_SUCCESS } from '@baazi-games/js-api-services'
import { config } from '@baazi-games/poker-shots/config'
import { API_PATH } from '@baazi-games/poker-shots/constants'
import { API_TOKEN } from './../../../token'

export class GetPokerShotSummary implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch faq and glossary information
   */
  async invoke(payload): Promise<APIResult> {

    const response = await ApiService.getInstance(API_TOKEN).post(API_PATH.GET_POKER_SHOT_SUMMARY, payload, {
      baseURL: config.API_BASE_URL,
      transformResponse: this.transformResponse
    })

    const { data = [], kind = '' } = response

    return { kind: kind, msg: data.data }
  }

  transformResponse = (res) => {
    try {
      if (
        res.status === API_SUCCESS &&
        res?.response?.data
      ) {
        const response = res.response.data
        return { kind: 'ok', data: response }
      }
    } catch (e) {
      ApiService.getInstance().logInfo(`GET FAQ and glossary API error: ${e}`)
    }
    return null
  }
}
