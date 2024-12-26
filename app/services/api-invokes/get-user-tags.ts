import { ApiService, API_SUCCESS, getQueryString } from '@baazi-games/js-api-services'
import { config } from '@poker-shots/config'
import { API_PATH } from '@poker-shots/constants'

export class GetUserTags implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch faq and glossary information
   */
  async invoke(payload): Promise<APIResult> {
    const queryString = getQueryString(payload)
    const response = await ApiService.getInstance().get(`${API_PATH.GET_USER_TAGS}?${queryString}`, {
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
      ApiService.getInstance().logInfo(`GET user tags API error: ${e}`)
    }
    return null
  }
}
