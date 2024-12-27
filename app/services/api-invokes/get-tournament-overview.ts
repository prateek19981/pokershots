import { ApiService, API_SUCCESS } from '@baazi-games/js-api-services'
import { API_PATH } from '@poker-shots/constants'
import { config } from '@poker-shots/config'
import { APIResult, BaseApiHandler, TransformResponseType } from '@poker-shots/types'

export class GetTournamentOverview implements BaseApiHandler {
  /*
   *  Function to invoke GET API to fetch tournament overview details
   */
  async invoke(payload, transformResponse: TransformResponseType): Promise<APIResult> {
    const response = await ApiService.getInstance().post(API_PATH.GET_TOURNAMENT_OVERVIEW, payload, {
      baseURL: config.API_BASE_URL,
      transformResponse: transformResponse ? transformResponse : this.transformResponse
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
      ApiService.getInstance().logInfo(`Error in API GetTournamentOverview: ${e}`)
    }
  }
}
