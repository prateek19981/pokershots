import { ApiService, API_SUCCESS } from '@baazi-games/js-api-services'
import { config } from '@poker-shots/config'
import { API_PATH } from '@poker-shots/constants'
import { BaseApiHandler, TransformResponseType, APIResult } from '@poker-shots/types'

interface GetPreflopModalDataPayload {
  user_id: number
  first_card: string
  second_card: string
  card_type: string
}

interface PreflopModalDataResponse {
  kind: string
  data: {
    userCards: {
      cardCount: string
      amount: string
      threeBet: string
      raise: string
      call: string
      fold: string
      check: string
      wonCount: string
      timesWonPerc: string
    }
    top10PlayersCards: {
      visible: true
      cardCount: string
      amount: string
      threeBet: string
      raise: string
      call: string
      fold: string
      check: string
      wonCount: string
      timesWonPerc: string
    }
  }
}

export class GetPreflopModalData implements BaseApiHandler {
  /**
   * Function to invoke POST API to fetch preflop range modal data
   */
  async invoke(payload: GetPreflopModalDataPayload, transformResponse?: TransformResponseType): Promise<APIResult> {
    const response = await ApiService.getInstance().post(API_PATH.GET_PREFLOP_MODAL_DATA_PATH, payload, {
      baseURL: config.API_BASE_URL,
      transformResponse: transformResponse ? transformResponse : this.transformResponse
    })

    const { data = [], kind = '' } = response

    return { kind: kind, msg: data.data }
  }

  transformResponse = ({ res }): PreflopModalDataResponse => {
    try {
      if (res.status === API_SUCCESS && res?.response?.data) {
        const response = res.response.data
        return { kind: 'ok', data: response }
      }
    } catch (e) {
      ApiService.getInstance().logInfo(`GetPreflopModalData API error: ${e}`)
    }
    return null
  }
}
