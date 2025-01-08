import { ApiService, API_SUCCESS } from '@baazi-games/js-api-services'
import { API_PATH } from '@poker-shots/constants'
import { BaseApiHandler, APIResult } from '@poker-shots/types'
import { API_TOKEN } from '../../config/token'

export class GetAskBaaziChatResponse implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch ask baazi chat replies
   */
  async invoke(payload): Promise<APIResult> {
    try {
      // using apiservice is causing error. so using fetch
      // TODO: pick this url dynamically
      return fetch(`https://psa.pokerbaazi.com/ps${API_PATH.ASK_BAAZI_CHAT}`, {
        method: 'POST', // Specifies the request method
        headers: {
          'Content-Type': 'application/json', // Specify the content type as JSON
          'Authorization': `Bearer ${API_TOKEN}`
        },
        body: JSON.stringify(payload) // The payload you want to send in the body of the request
      })
        .then(response => response.json()) // Parse the JSON response

    } catch (e) {
      console.log('GetAskBaaziChatResponse ~ invoke ~ e:', e)

    }

  }

  transformResponse = (res) => {
    try {
      if (
        res.status === API_SUCCESS &&
        res?.response?.data
      ) {
        const response = res.response.data
        return { kind: 'ok', data: response }
      }
    } catch (e) {
      ApiService.getInstance().logInfo(`GET Ask baazi chat error: ${e}`)
    }
    return {}
  }
}
