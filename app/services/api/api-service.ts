import axios, { AxiosInstance } from 'axios'

import { config, updateDefaultConfig } from '@baazi-games/poker-shots/config'

import { APIError, getGeneralApiProblem } from './api-problem'
import {API_CONFIG, API_OK, API_RESPONSE_TYPE, API_TIMEOUT, MAX_RETRY, REFRESH_TOKEN_TIME, RETRY_APIS} from './api-constants'
import { ERROR_CODES, TOKEN_ERROR_CODES } from './api-error-code'
import { AUTH_ENV } from '@baazi-games/poker-shots/constants'

const isUnauthorizedResponse = (res) => {
  return (
    res?.error &&
    res.error[0]?.code &&
    TOKEN_ERROR_CODES.includes(res.error[0].code)
  )
}

const responseTransformer = (res, transformResponse) => {
  if (typeof res === 'string' || res instanceof String) {
    try {
      res = JSON.parse(`${res}`)
      if (isUnauthorizedResponse(res)) {
        return res
      }
    } catch (e) {
      // String is not in JSON format
      // handling specific case when api call is success and response is in string and equals to 'Success'
      if (res === 'Success') {
        res = { status: 'success', response: {} }
      } else {
        // For other case throwing json parse error
        throw e
      }
    }
  }

  let transformedResponse =
    transformResponse && ['success', 'ok'].includes(res?.status)
      ? transformResponse(res)
      : res
  if (
    typeof transformedResponse === 'string' ||
    transformedResponse instanceof String
  ) {
    transformedResponse = JSON.parse(`${transformedResponse}`)
  }
  return res?.status === 'success'
    ? { ...transformedResponse, status: res?.status }
    : transformedResponse
}

interface Options {
  transformRequest?: FunctionTypeObject
  transformResponse?: FunctionTypeObject
  baseURL?: string
  extras?: {
    timeout?: number
    app_instance_id?: string
    params?: ObjectType
  }
}

interface Logger {
  log? : FunctionType
  error? : FunctionType
  onRequest?: FunctionType
  onResponse?: FunctionType
}

interface ApiServiceOptions {
  configType?: configType
  config?: ObjectInterface
  commonRequestParams?: commonRequestParamsType
  logger?: Logger
  getNewIdToken?: getNewIdTokenFunctionType
  getDecodedToken?: getDecodedTokenFunctionType
}

interface IRefreshTokenRequest {
  resolver: any
  requestTag: string
}

class ApiService {
  /**
   *
   *
   * @static
   * @type ApiService
   * @memberof ApiService
   */
  static instance: ApiService

  /**
   *
   *
   * @type {*}
   * @memberof ApiService
   */
  axiosClient: AxiosInstance

  /**
   *
   *
   * @memberof ApiService
   */

  private readonly unAuthApiCount: ObjectTypeNumber
  private readonly retryCounter: ObjectTypeNumber
  private tokenExpirationTime: number
  private refreshTokenRequestsArray: IRefreshTokenRequest[] = []
  public configType: configType
  public config: ObjectInterface
  public getDecodedToken
  public getNewIdToken
  public logout
  public commonRequestParams = {}
  public logger: Logger

  /**
   *init all config
   */
  constructor() {
    this.axiosClient = axios.create({ ...API_CONFIG, baseURL: config.ACCOUNT_API })
    this.tokenExpirationTime = Date.now()
    this.unAuthApiCount = {}
    this.retryCounter = {}
    this.configureInterceptors()
  }

  init = (options:ApiServiceOptions) => {
    const { configType = AUTH_ENV.QA, config = {}, getDecodedToken, getNewIdToken, commonRequestParams = {}, logger } = options
    this.updateConfig(configType, config)
    this.firebaseConfig(getDecodedToken, getNewIdToken)
    this.commonRequestParams = commonRequestParams
    this.logger = logger
  }

  /**
   *
   *
   * @static
   * @memberof ApiService
   */
  static getInstance = (firebaseIdToken = null) => {
    if (!ApiService.instance) {
      ApiService.instance = new ApiService()
    }
    if (firebaseIdToken) {
      API_CONFIG.headers.Authorization = `Bearer ${firebaseIdToken}`
      ApiService.instance.setTokenExpirationTime('getInstance').then(() => {})
    }
    return ApiService.instance
  }

  logInfo = (message) =>{
    this.logger?.log(message)
  }

  logError = (message) =>{
    this.logger?.error(message)
  }

  logRequest= async (request)=>{
    if(this.logger.onRequest){
      this.logger?.onRequest(request)
    }
  }

  logResponse= async (response)=>{
    if (this.logger.onResponse){
      this.logger?.onResponse(response)
    }
  }


  /**
   *
   * To set token expiration time
   * @memberof ApiService
   */
  setTokenExpirationTime = async (tag = 'UNKNOWN') => {
    this.logInfo(`ApiService::setTokenExpirationTime - tag - ${tag} = this.getDecodedToken - ${!!this.getDecodedToken}`)
    if (this.getDecodedToken) {
      try {
        const { issuedAtTime, expirationTime } = await this.getDecodedToken()
        this.logInfo(`ApiService::setTokenExpirationTime - issuedAtTime - ${issuedAtTime} - expirationTime - ${expirationTime}`)

        this.tokenExpirationTime = (expirationTime || 0) * 1000 - REFRESH_TOKEN_TIME
      } catch (error) {
        this.logInfo(`Error in setTokenExpirationTime ${error}` + error)
      }
    }
  }

  /**
   * get config from
   * @param configType : string
   * @param config : object
   */
  updateConfig = (configType: configType, config = {}) => {
    updateDefaultConfig(configType, config || {})
    this.configType = configType
    this.config = config
  }

  firebaseConfig = (getDecodedToken, getNewIdToken) => {
    this.getDecodedToken = getDecodedToken
    this.getNewIdToken = getNewIdToken
  }

  /**
   * Updates the auth token
   */
  setAuthToken = async (token: string | undefined, tag = 'UNKNOWN') => {
    this.logInfo(`ApiService::setAuthToken - tag - ${tag}`)
    if (token) {
      API_CONFIG.headers.Authorization = `Bearer ${token}`
      await this.setTokenExpirationTime(tag)
    } else {
      API_CONFIG.headers.Authorization = ''

      this.tokenExpirationTime = Date.now()
    }
  }

  /**
   * Updates the auth token
   */
  getAuthToken = () => {
    return API_CONFIG.headers.Authorization
  }

  logoutHandler = (logout = () => {}) => {
    this.logout = logout
  }
  /**
   *
   * To handle request
   * @memberof ApiService
   */
  requestHandler = (request) => {
    return request
  }

  /**
   *
   * To handle error
   * @memberof ApiService
   */
  errorHandler = (error) => {
    return getGeneralApiProblem(error)
  }

  /**
   *
   * To handle success
   * @memberof ApiService
   */
  successHandler = (response) => {
    const { statusText } = response
    let { data } = response

    /**
     * data is coming as a string so used JSON.parse
     */
    if (typeof data === 'string' || data instanceof String) {
      data = JSON.parse(`${data}`)
    }

    if (statusText === 'OK') {
      delete this.retryCounter[response?.config?.url]
      response.kind = API_OK
      return { ...response, data }
    } else if (data?.status === 'success') {
      delete data.status
      delete this.retryCounter[response?.config?.url]
      response.kind = API_OK
      return { ...response, data }
    } else if (response?.status === 200) {
      delete this.retryCounter[response?.config?.url]
      response.kind = API_OK
      return { ...response, data }
    } else if (response?.status === 401) {
      delete this.retryCounter[response?.config?.url]
      return this.handleUnauthorizedError(response)
    } else {
      if (data.code === undefined) {
        data.code = response?.status
      }
      return this.errorHandler(data)
    }
  }

  requestResolver = (idToken = '') => {
    this.refreshTokenRequestsArray.forEach((refreshTokenRequest) => {
      this.logInfo(`ApiService::request resolver - Going to resolve tag - ${refreshTokenRequest.requestTag} - with idToken - ${idToken}`)
      refreshTokenRequest.resolver(idToken)
    })
    this.refreshTokenRequestsArray.length = 0
  }

  refreshToken = (requestTag: string) => {
    this.logInfo(`ApiService::refreshToken - called by - ${requestTag}, length: ${this.refreshTokenRequestsArray.length}`)
    return new Promise<string>((resolve) => {
      if (!this.refreshTokenRequestsArray.length) {
        this.refreshTokenRequestsArray.push({ resolver: resolve, requestTag })
        this.logInfo(`ApiService::refreshToken refreshTokenRequestsArray is EMPTY - refreshTokenRequests - ${this.refreshTokenRequestsArray.map((refreshTokenRequest) => refreshTokenRequest.requestTag)}`)

        // Timeout added in case getNewIdToken is not resolved then it automatically resolves all the requests after 5000 with old token
        const timeout = setTimeout(()=> {
          this.requestResolver()
        }, 5000)

        this.getNewIdToken().then((idToken: string)=> {
          clearTimeout(timeout)
          this.logInfo(`ApiService::refreshToken GOT ID TOKEN - requestTag - ${requestTag} - ${idToken}`)
          if (idToken) {
            this.logInfo(`ApiService::refreshToken setting authToken`)
            this.setAuthToken(idToken, requestTag).then(() => {
              this.requestResolver(idToken)
            })
          } else {
            this.logInfo(`ApiService::refreshToken SHOULD NEVER COME HERE`)
          }

        })
        .catch((error) => {
          clearTimeout(timeout)
          this.requestResolver()
          this.logInfo(`ApiService::refreshToken CATCH BLOCK ERROR - ${error}`)
        })

      } else {
        this.refreshTokenRequestsArray.push({ resolver: resolve, requestTag })
        this.logInfo(`ApiService::refreshToken refreshTokenRequestsArray is PRESENT - refreshTokenRequests - ${this.refreshTokenRequestsArray.map((refreshTokenRequest) => refreshTokenRequest.requestTag)}`)
      }
    })
  }

  /**
   *
   * Setup interceptor
   * @memberof ApiService
   */
  configureInterceptors = () => {
    this.axiosClient.interceptors.request.use(async (request) => {

      const requestTag = request.url
      if (
        request.headers.Authorization &&
        this.tokenExpirationTime < Date.now()
      ) {
        try {
          this.logInfo(`ApiService::configureInterceptors - ${requestTag} - Fetching current user idToken for authorization header`);
          const idToken = await this.refreshToken(requestTag)
          if (idToken) {
            this.logInfo(`ApiService::configureInterceptors - ${requestTag} - Got current user idToken for authorization header`)
            request.headers.Authorization = 'Bearer ' + idToken
          }
        } catch (error) {
          if (error?.code === 'auth/user-token-expired') {
            // Token expired/invalidated from backend, showing custom message
            this.logError(`ApiService::configureInterceptors - Axios API interceptor: ${request.url}: user logged out due to token expiry`)
            this.logout('There was an error authenticating your session. Not able to get token')
          } else {
            this.logInfo(`ApiService::configureInterceptors - Axios API interceptor: ${request.url}: unknown error: ${error}`)
          }
        }
      }
      await this.logRequest(request);
      return this.requestHandler(request)
    })
    this.axiosClient.interceptors.response.use(
      async (response) => {
        await this.logResponse(response)
        return this.successHandler(response)
      },
      async (error) => {
        await this.logResponse(error)
        return this.errorHandler(error)
      },
    )
  }

  /**
   * Handle unauthorized error
   * fetch new token from firebase
   * re-run the api call
   * */
  handleUnauthorizedError = (response: any) => {
    if (!this.getNewIdToken) {
      this.logInfo(`Handle unauthorized error: ${response.request.responseURL}: current user not found`)
      this.logout('There was an error authenticating your session. Not able to get token')
      return Promise.reject(response.error)
    }

    this.logInfo(`Handle unauthorized error: ${response.request.responseURL}: refreshing token for ${this.unAuthApiCount[response.request.responseURL] || 1} times`)

    // Checking the count of unauthorised api call to prevent infinite call to the function
    if (this.unAuthApiCount[response.request.responseURL]) {
      if (this.unAuthApiCount[response.request.responseURL] >= MAX_RETRY) {
        this.logInfo(`Handle unauthorized error: ${response.request.responseURL}: max refresh reached ${this.unAuthApiCount[response.request.responseURL]} times`)
        delete this.unAuthApiCount[response.request.responseURL]
        return Promise.reject(response.error)
      } else {
        this.unAuthApiCount[response.request.responseURL] += 1
      }
    } else {
      this.unAuthApiCount[response.request.responseURL] = 1
    }

    return new Promise((resolve, reject) => {
      ;(async () => {
        try {
          // original request, with old auth header
          const originalRequest = response.config

          // Fetch new idToken from firebase, using force refresh = true
          const idToken = await this.refreshToken(`handleUnauthorizedError_${originalRequest?.uri}`)

          // Updating original request to use new valid idToken as authorization header
          originalRequest.headers.Authorization = 'Bearer ' + idToken

          const finalResponse = await this.axiosClient.request(originalRequest)
          delete this.unAuthApiCount[response.request.responseURL]
          resolve(finalResponse)
        } catch (error) {
          if (error?.code === 'auth/user-token-expired') {
            // Token expired/invalidated from backend, showing custom message
            this.logInfo(`Handle unauthorized error: ${response.request.responseURL}: user logged out due to token expiry`)

            this.logInfo('There was an error authenticating your session. Not able to get token')
            this.logout('There was an error authenticating your session. Not able to get token')
          } else {
            this.logInfo(`Handle unauthorized error: ${response.request.responseURL}: unknown error: ${error}`)
            reject(error)
          }
        }
      })()
    })
  }

  onException = (error, timeout, requestType, apiPath, options, payload?) => {
    timeout && clearTimeout(timeout)

    if (
      RETRY_APIS.includes(apiPath) &&
      (!this.retryCounter[apiPath] || this.retryCounter[apiPath] < MAX_RETRY)
    ) {
      this.retryCounter[apiPath] = (this.retryCounter[apiPath] || 0) + 1

      if (requestType === 'GET') {
        return this.get(apiPath, options)
      } else if (requestType === 'POST') {
        return this.post(apiPath, payload, options)
      } else if (requestType === 'PUT') {
        return this.put(apiPath, payload, options)
      } else if (requestType === 'DELETE') {
        return this.delete(apiPath, payload, options)
      } else {
        delete this.retryCounter[apiPath]
        throw error
      }
    } else if (error?.name === 'TypeError') {
      delete this.retryCounter[apiPath]
      throw new APIError('Network Error', ERROR_CODES.CUSTOM_API_TYPE_ERROR)
    } else {
      delete this.retryCounter[apiPath]
      throw error
    }
  }

  /**
   *
   * GET request method
   * @memberof ApiService
   */
  get = async (apiPath: string, options?: Options): Promise<any> => {
    const source = axios.CancelToken.source()
    let timeout: any
    const baseURL = options?.baseURL || config?.ACCOUNT_API

    return await this.axiosClient
      .get(apiPath, {
        baseURL: baseURL,
        cancelToken: source.token,
        headers: API_CONFIG.headers,
        transformRequest: [
          (data, headers) => {
            timeout = setTimeout(source.cancel, options?.extras?.timeout || API_TIMEOUT)
            return options?.transformRequest ? options.transformRequest(data, headers) : data},
        ],
        transformResponse: (res) =>
          responseTransformer(res, options?.transformResponse),
        responseType: API_RESPONSE_TYPE,
        // validateStatus returns the response in case of error
        validateStatus: () => true,
        ...options?.extras,
      })
      .then((response) => {
        clearTimeout(timeout)
        return response
      })
      .catch((error) =>
        this.onException(error, timeout, 'GET', apiPath, options)
      )
  }

  /**
   *
   * DELETE request method
   * @memberof ApiService
   */
  delete = async (apiPath: string, payload: Record<string, any>, options?: Options): Promise<any> => {
    const source = axios.CancelToken.source()
    const timeout = setTimeout(source.cancel, options?.extras?.timeout || API_TIMEOUT)
    const baseURL = options?.baseURL || config?.API_BASE_URL

    return await this.axiosClient
      .delete(apiPath, {
        data: payload,
        headers: API_CONFIG.headers,
        baseURL: baseURL,
        transformResponse: (res) => responseTransformer(res, options?.transformResponse),
        // validateStatus returns the response in case of error
        validateStatus: () => true,
      })
      .then((response) => {
        return response
      })
      .catch((error) =>
        this.onException(error, timeout, 'DELETE', apiPath, options, payload),
      )
  }

  /**
   *
   * POST request method
   * @memberof ApiService
   */
  post = async (apiPath: string, payload: Record<string, any>, options?: Options): Promise<any> => {
    const source = axios.CancelToken.source()
    let timeout
    const baseURL = options?.baseURL || config?.ACCOUNT_API

    return await this.axiosClient
      .post(apiPath, JSON.stringify({ ...payload, ...this.commonRequestParams }), {
        baseURL: baseURL,
        cancelToken: source.token,
        headers: API_CONFIG.headers,
        transformRequest: [
          (data, headers) => {
            timeout = setTimeout(source.cancel, options?.extras?.timeout || API_TIMEOUT)
            return options?.transformRequest ? options.transformRequest(data, headers) : data
          },
        ],
        transformResponse: (res) => responseTransformer(res, options?.transformResponse),

        // validateStatus returns the response in case of error
        validateStatus: () => true,
      })
      .then((response) => {
        clearTimeout(timeout)
        return response
      })
      .catch((error) =>
        this.onException(error, timeout, 'POST', apiPath, options, payload),
      )
  }

  /**
   *
   * PUT request method
   * @memberof ApiService
   */
  put = async (apiPath: string, payload: Record<string, any>, options?: Options): Promise<any> => {
    const source = axios.CancelToken.source()
    let timeout: any
    const baseURL = options?.baseURL || config?.ACCOUNT_API

    return await this.axiosClient
      .put(apiPath, JSON.stringify(payload), {
        baseURL: baseURL,
        cancelToken: source.token,
        headers: API_CONFIG.headers,
        transformRequest: (data, headers) => {
          timeout = setTimeout(source.cancel, options?.extras?.timeout || API_TIMEOUT)
          return options?.transformRequest ? options.transformRequest(data, headers) : data
        },
        transformResponse: (res) => responseTransformer(res, options?.transformResponse),
        // validateStatus returns the response in case of error
        validateStatus: () => true,
      })
      .then((response) => {
        clearTimeout(timeout)
        return response
      })
      .catch((error) =>
        this.onException(error, timeout, 'PUT', apiPath, options, payload),
      )
  }

  /**
   *
   * PATCH request method
   * @memberof ApiService
   */
  patch = async (apiPath: string, payload: Record<string, any>) => {
    return await this.axiosClient
      .patch(apiPath, payload)
      .then((response) => response)
  }
}

export default ApiService
