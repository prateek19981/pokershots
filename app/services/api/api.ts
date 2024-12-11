import { GetPreflopModalData } from '../api-invokes/get-preflop-modal-data'
import { GetFAQnGlossary } from '../api-invokes/get-faq-glossary'
import { GetOpponentOverallStats } from '../api-invokes/get-opponent-overall-stats'
import { GetOpponentStats } from '../api-invokes/get-opponent-stats'
export * from '@baazi-games/js-api-services'

import { UserInfoResponse } from '@poker-shots/types'
import { GetUser } from '../api-invokes/get-user'
import { GetPokerShotSummary } from '../api-invokes/get-pokershot-summary'
import { GetTournamentWinners } from '@baazi-games/js-api-services/src/api-invokes/get-tournament-winners'
import { GetTournamentData } from '../api-invokes/get-tournament-data'
import { GetSearchQueryResult } from '../api-invokes/get-search-results'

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

  static getTournamentData(payload): Promise<APIResult> {
    return new GetTournamentData().invoke(payload)
  }

  static getSearchResult(payload): Promise<APIResult> {
    return new GetSearchQueryResult().invoke(payload)
  }
}
