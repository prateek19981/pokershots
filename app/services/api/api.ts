import { GetPreflopModalData } from '../api-invokes/get-preflop-modal-data'
import { GetFAQnGlossary } from "../api-invokes/get-faq-glossary";
import { GetOpponentOverallStats } from "../api-invokes/get-opponent-overall-stats";
import { GetOpponentStats } from "../api-invokes/get-opponent-stats";
export * from '@baazi-games/js-api-services'

import { UserInfoResponse } from 'app/types/user-info.type'
import { GetUser } from '../api-invokes/get-user'
import { GetPokerShotSummary } from '../api-invokes/get-pokershot-summary'

/**
 * Manages all requests to the API.
 */
export class Api {
  /**
   * Get the users' data
   */
  static getUserInfo(payload, transformResponse?: TransformResponseType): Promise<UserInfoResponse> {
    return new GetUser().invoke(payload, transformResponse)
  }

  static async getFAQnGlossary(payload, transformResponse?: TransformResponseType): Promise<APIResult> {
    return new GetFAQnGlossary().invoke(payload, transformResponse)
  }

  static async getPreflopModalData(payload, transformResponse?: TransformResponseType): Promise<APIResult> {
    return new GetPreflopModalData().invoke(payload, transformResponse)
  }

  static async getOpponentStats(payload): Promise<APIResult> {
    return new GetOpponentStats().invoke(payload)
  }

  static async getOpponentOverallStats(payload): Promise<APIResult> {
    return new GetOpponentOverallStats().invoke( payload )
  }

  static getPokerShotSummary(payload): Promise<APIResult> {
    return new GetPokerShotSummary().invoke(payload)
  }
}
