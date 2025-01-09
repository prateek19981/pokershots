import { ApiService, API_SUCCESS } from '@baazi-games/js-api-services'
import { config } from '@poker-shots/config'
import { API_PATH } from '@poker-shots/constants'
import { BaseApiHandler, APIResult } from '@poker-shots/types'

export class GetAskBaaziChatResponse implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch ask baazi chat replies
   */
  async invoke(payload): Promise<APIResult> {
    try {
      // using apiservice is causing error. so using fetch
      const response = await ApiService.getInstance().post(API_PATH.ASK_BAAZI_CHAT, payload, {
        baseURL: config.API_BASE_URL,
        transformResponse: this.transformResponse,
        extras: {
          timeout: 30000
        }
      })

      const { data = {}, kind = ''}  = response ?? {}

      return { kind: kind, msg: data?.data?.message ?? {} }
    } catch (e){
      console.log('GetAskBaaziChatResponse ~ invoke ~ e:', e)

    }

  }

  transformResponse = (res) => {
    try {
      if (
        res.status === API_SUCCESS &&
        res.response
      ) {
        const response = res?.response
        return { kind: 'ok', data: response }
      }
    } catch (e) {
      ApiService.getInstance().logInfo(`GET Ask baazi chat error: ${e}`)
    }
    return {}
  }
}
