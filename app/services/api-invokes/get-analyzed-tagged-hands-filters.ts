import { ApiService, API_SUCCESS, getQueryString } from '@baazi-games/js-api-services'
import { config } from '@poker-shots/config'
import { API_PATH } from '@poker-shots/constants'
import { APIResult, BaseApiHandler } from '@poker-shots/types'

export class GetAnalyzedTaggedHandsFilters implements BaseApiHandler {
  /**
   * Function to invoke POST API to edit user tag
   */
  async invoke(payload): Promise<APIResult> {
    const queryString = getQueryString(payload)
    const response = await ApiService.getInstance().get(`${API_PATH.GET_ANALYZED_TAGGED_HANDS_FILTERS}?${queryString}`, {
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
      ApiService.getInstance().logInfo(`EDIT user tags API error: ${e}`)
    }
    return null
  }
}
