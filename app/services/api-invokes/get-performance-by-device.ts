import { ApiService, API_SUCCESS } from '@baazi-games/js-api-services'
import { config } from '@poker-shots/config'
import { API_PATH } from '@poker-shots/constants'
import { APIResult, BaseApiHandler } from '@poker-shots/types'

export class GetPerformanceByDevice implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch performance stats by device
   */
  async invoke(payload): Promise<APIResult> {
    const response = await ApiService.getInstance().post(API_PATH.GET_PERFORMANCE_BY_DEVICE, payload, {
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

        const datasets = {
          mobile: [response[0].mobile, 0],
          desktop: [0, response[0].desktop]
        }
        const chartMessage = response[0].text_display

        return { kind: 'ok', data: { datasets, chartMessage, labels: [''] } }
      }
    } catch (e) {
      ApiService.getInstance().logInfo(`Error in fetching performance stats by device: ${e}`)
    }
    return null
  }
}
