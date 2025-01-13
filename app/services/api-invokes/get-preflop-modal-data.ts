import { ApiService, API_SUCCESS } from '@baazi-games/js-api-services'
import { config } from '@poker-shots/config'
import { BaseApiHandler, TransformResponseType, APIResult } from '@poker-shots/types'
import { API_OK, API_PATH } from '@poker-shots/constants'

interface GetPreflopModalDataPayload {
  user_id: number
  first_card: string
  second_card: string
  card_type: string
  position: string
}

interface PreflopModalDataResponse {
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

export class GetPreflopModalData implements BaseApiHandler {
  /**
   * Function to invoke POST API to fetch preflop range modal data
   */
  async invoke(payload: GetPreflopModalDataPayload, transformResponse?: TransformResponseType): Promise<APIResult> {
    const result = await ApiService.getInstance().post(API_PATH.GET_PREFLOP_MODAL_DATA_PATH, payload, {
      baseURL: config.API_BASE_URL,
      transformResponse: transformResponse ? transformResponse : this.transformResponse
    })
    const { data = {}, kind = '' } = result

    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

  transformResponse = (res): PreflopModalDataResponse => {
    try {
      if (res?.status === API_SUCCESS && res?.response?.data) {
        const { userCards, top10PlayersCards } = res?.response?.data[0] ?? {}
        const transformedResponse = {
          userCards: {
            cardCount: userCards?.cardCount,
            amount: userCards?.amount,
            threeBet: userCards?.threeBet,
            raise: userCards?.raise,
            call: userCards?.call,
            fold: userCards?.fold,
            check: userCards?.check,
            wonCount: userCards?.wonCount,
            timesWonPerc: userCards?.timesWonPerc
          },
          top10PlayersCards: {
            visible: top10PlayersCards?.visible,
            cardCount: top10PlayersCards?.cardCount,
            amount: top10PlayersCards?.amount,
            threeBet: top10PlayersCards?.threeBet,
            raise: top10PlayersCards?.raise,
            call: top10PlayersCards?.call,
            fold: top10PlayersCards?.fold,
            check: top10PlayersCards?.check,
            wonCount: top10PlayersCards?.wonCount,
            timesWonPerc: top10PlayersCards?.timesWonPerc
          }
        }
        return transformedResponse
      }
    } catch (e) {
      ApiService.getInstance().logInfo(`GetPreflopModalData API error: ${e}`)
    }
    return null
  }
}
