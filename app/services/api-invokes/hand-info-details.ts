import { ApiService, API_SUCCESS } from '@baazi-games/js-api-services'
import { config } from '@poker-shots/config'
import { API_PATH } from '@poker-shots/constants'
import { BaseApiHandler, TransformResponseType, APIResult } from '@poker-shots/types'

export class GetHandInfoDetails implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch faq and glossary information
   */
  async invoke(payload): Promise<APIResult> {
    const response = await ApiService.getInstance().post(API_PATH.GET_HAND_INFO_DETAILS, payload, {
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
      ApiService.getInstance().logInfo(`GET FAQ and glossary API error: ${e}`)
    }
    return null
  }
}
