import { ApiService } from '@baazi-games/js-api-services'
import { config } from '@baazi-games/poker-shots/config'
import { API_PATH } from '@baazi-games/poker-shots/constants'



export class GetUser implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user details
   */
  async invoke(transformResponse?: TransformResponseType): Promise<GetUserResult> {
    const result = await ApiService.get?.(API_PATH.GET_USER_PATH, {
      baseURL: config.API_BASE_URL,
      transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, user: data }
  }
}
