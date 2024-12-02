import { GetUser } from "../api-invokes/get-user";

/**
 * Manages all requests to the API.
 */
export class Api {
  /**
   * Get the users' data
   */
  static async getUser(transformResponse?: TransformResponseType): Promise<GetUserResult> {
    return new GetUser().invoke( transformResponse )
  }
  
}
