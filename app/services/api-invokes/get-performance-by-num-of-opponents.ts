import { ApiService, API_SUCCESS } from '@baazi-games/js-api-services'
import { config } from '@poker-shots/config'
import { API_PATH } from '@poker-shots/constants'
import { APIResult, BaseApiHandler } from '@poker-shots/types'

export class GetPerformanceByNumOfOpponents implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch performance stats by number of opponents
   */
  async invoke(payload): Promise<APIResult> {

    const response = await ApiService.getInstance().post(API_PATH.GET_PERFORMANCE_BY_NO_OPPONENTS, payload, {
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
          avg_hand_winning_percentage: [],
          avg_session_winning_percentage: [],
          avg_win_rate: []
        }
        const labels = []
        const chartMessage = {
          hand_winning_percentage: '',
          session_winning_percentage: '',
          winrate: ''
        }

        const graphData = response[0]?.noOfOpponentsResponseData?.graphData || {}
        const messageData = response[0]?.noOfOpponentsResponseData?.bestNoOpponents || {}
        const sessionLengthLabels = response[0]?.noOfOpponentsResponseData?.noOpponentsLabels || []

        sessionLengthLabels.forEach((label) => {
          const data = graphData[label]
          if (data) {
            datasets.hand_winning_percentage.push(data.hand_winning_percentage)
            datasets.session_winning_percentage.push(data.session_winning_percentage)
            datasets.winrate.push(data.winrate)
            datasets.avg_hand_winning_percentage.push(data.avg_hand_winning_percentage)
            datasets.avg_session_winning_percentage.push(data.avg_session_winning_percentage)
            datasets.avg_win_rate.push(data.avg_win_rate)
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
      ApiService.getInstance().logInfo(`Error in fetching performance stats by number of opponents: ${e}`)
    }
    return null
  }
}
