import { GetFAQnGlossary } from '../api-invokes/get-faq-glossary'
import { GetUser } from '../api-invokes/get-user'
import { GetPreflopModalData } from '../api-invokes/get-preflop-modal-data'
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
}
