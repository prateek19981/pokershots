import { ApiService } from '@baazi-games/js-api-services'
import { config } from '@poker-shots/config'
import { API_PATH } from '@poker-shots/constants'
import { BaseApiHandler, TransformResponseType, UserInfoResponse } from '@poker-shots/types'

export class GetUser implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user details
   */
  async invoke(body, transformResponse?: TransformResponseType): Promise<UserInfoResponse> {
    const result = await ApiService.getInstance().post(API_PATH.GET_USER_PATH, body, {
      baseURL: config.API_BASE_URL,
      transformResponse
    })
    const { data = {}, kind = '' } = result
    if (kind === 'ok') {
      return data as UserInfoResponse
    }
  }
}
