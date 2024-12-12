import { GetPreflopModalData } from '../api-invokes/get-preflop-modal-data'
import { GetFAQnGlossary } from "../api-invokes/get-faq-glossary";
import { GetOpponentOverallStats } from "../api-invokes/get-opponent-overall-stats";
import { GetOpponentStats } from "../api-invokes/get-opponent-stats";
import { GetUser } from "../api-invokes/get-user";
export * from '@baazi-games/js-api-services'

/**
 * Manages all requests to the API.
 */
export class Api {
  /**
   * Get the users' data
   */
  static async getUser(transformResponse?: TransformResponseType): Promise<GetUserResult> {
    return new GetUser().invoke(transformResponse)
  }

  static async getFAQnGlossary(payload, transformResponse?: TransformResponseType): Promise<APIResult> {
    return new GetFAQnGlossary().invoke(payload, transformResponse)
  }

  static async getPreflopModalData(payload, transformResponse?: TransformResponseType): Promise<APIResult> {
    return new GetPreflopModalData().invoke(payload, transformResponse)
  }

  static async getOpponentStats(payload): Promise<APIResult> {
    return new GetOpponentStats().invoke( payload )
  }

  static async getOpponentOverallStats(payload): Promise<APIResult> {
    return new GetOpponentOverallStats().invoke( payload )
  }
  
}
