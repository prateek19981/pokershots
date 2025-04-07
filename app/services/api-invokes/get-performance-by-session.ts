import { ApiService, API_SUCCESS } from '@baazi-games/js-api-services'
import { config } from '@poker-shots/config'
import { API_PATH } from '@poker-shots/constants'
import { APIResult, BaseApiHandler } from '@poker-shots/types'

export class GetPerformanceBySession implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch performance stats by session length
   */
  async invoke(payload): Promise<APIResult> {
    const response = await ApiService.getInstance().post(API_PATH.GET_PERFORMANCE_BY_SESSION_LENGTH, payload, {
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
          hand_winning_percentage: [],
          session_winning_percentage: [],
          winrate: [],
          average_session_winning_percentage: '',
          average: ''
        }
        const labels = []
        const chartMessage = {
          hand_winning_percentage: '',
          session_winning_percentage: '',
          winrate: ''
        }

        const graphData = response[0]?.sessionLengthResponseData?.graphData || {}
        const messageData = response[0]?.sessionLengthResponseData?.bestSessionLength || {}
        const sessionLengthLabels = response[0]?.sessionLengthResponseData?.sessionLengthLabels || []
        const average = response[0]?.sessionLengthResponseData?.avgGraphLineData

        sessionLengthLabels.forEach((label) => {
          const data = graphData[label]
          if (data) {
            datasets.hand_winning_percentage.push(data.hand_winning_percentage)
            datasets.session_winning_percentage.push(data.session_winning_percentage)
            datasets.winrate.push(data.winrate)
            datasets.average_session_winning_percentage = graphData.average
            datasets.average = average
            labels.push(label)
          }
        })
        if (messageData) {
          chartMessage.hand_winning_percentage = messageData.winningHands.message || ''
          chartMessage.session_winning_percentage = messageData.winningSession.message || ''
          chartMessage.winrate = messageData.winrate.message || ''
        }

        return { kind: 'ok', data: { datasets, labels, chartMessage } }
      }
    } catch (e) {
      ApiService.getInstance().logInfo(`Error in fetching performance stats by session length: ${e}`)
    }
    return null
  }
}
