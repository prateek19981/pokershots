import { ApiService, API_SUCCESS } from '@baazi-games/js-api-services'
import { API_PATH, API_OK } from '@poker-shots/constants'
import { config } from '@poker-shots/config'
import { SearchListingProps } from '@poker-shots/utils'
import { APIResult, BaseApiHandler } from '@poker-shots/types'

interface SearchQueryPayload {
  query: string
  limit: number
  offset: number
}

interface SearchResponse {
  kind: string
  data: SearchListingProps
  pagination: ObjectType
}

export class GetSearchQueryResult implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch winners for a tournament
   */

  buildQueryString = (params: Record<string, any>): string => Object.keys(params)
    .filter((key) => params[key] !== '' && params[key] !== undefined && params[key] !== null) // Exclude empty, undefined, and null values
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
    .join('&')

  async invoke(payload: SearchQueryPayload): Promise<APIResult> {
    const queryString = this.buildQueryString(payload)
    try {
      const result = await ApiService.getInstance().get(
        `${API_PATH.SEARCH_AND_COMPARE}?${queryString}`,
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
      return { kind: 'error', msg: 'Something went wrong' }
    }
  }
  /** func to transform account-api-invokes response */
  transformResponse = (res: any): SearchResponse => {

    try {
      if (res.status === API_SUCCESS && res?.response?.data?.records) {
        const { records, nextOffset, totalCount, totalPages } = res.response.data
        return {
          kind: 'ok',
          data: records,
          pagination: { nextOffset, totalCount, totalPages }
        }
      }
    } catch (e) {
      console.error('API Transform Error:', e)
    }
    return { kind: 'error', data: [], pagination: {} }
  }
}