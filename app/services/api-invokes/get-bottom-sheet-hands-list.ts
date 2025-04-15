import { ApiService, API_SUCCESS, getQueryString } from '@baazi-games/js-api-services'
import { config } from '@poker-shots/config'
import { API_PATH } from '@poker-shots/constants'
import { APIResult, BaseApiHandler } from '@poker-shots/types'

export class GetBottomSheetAnalyzedHandsList implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch faq and glossary information
   */
  async invoke(payload): Promise<APIResult> {
    const queryString = getQueryString(payload)
    const response = await ApiService.getInstance().get(`${API_PATH.GET_BOTTOM_SHEET_HANDS_LIST}?${queryString}`, {
      baseURL: config.API_BASE_URL,
      transformResponse: this.transformResponse
    })

    const { data = [], kind = '' } = response

    return { kind: kind, msg: data }
  }

  transformResponse = (res) => {
    try {
      if (res.status === API_SUCCESS && res?.response?.data) {
        const response = res.response.data
        return { kind: 'ok', data: response }
      }
    } catch (e) {
      ApiService.getInstance().logInfo(`GET TOP HANDS API error: ${e}`)
    }
    return null
  }
}
