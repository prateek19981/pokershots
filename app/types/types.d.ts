type API_TYPE_OK = 'ok'

export interface User {
  profileDetails: any
  userDetails: {
    balance: number
    profileCompleteness: number
    profileUrl: string
    skillLevel: string
    skillReward: string
    userName: string
  }
}

export type TransformResponseType = (...args) => ObjectInterface

export interface BaseApiHandler {
  invoke:
    | ((payload?: any, transformResponse?: TransformResponseType) => Promise<any>)
    | ((transformResponse?: TransformResponseType) => Promise<any>)
  formatRequest?: (request: any) => any
  formatResponse?: (response: any) => any
}

export interface ObjectInterface {
  [key: string]: any
}
export interface Response<K> {
  api_version: string
  api_code: number
  status: 'ok' | 'not-ok'
  data: K
  errCode: number
  errMessage: string
}

export type APIResult = {
  kind: API_TYPE_OK
  msg: ObjectInterface
  data?: any
}

export type GetUserResult = {
  kind: API_TYPE_OK
  user: User
}

export type DefaultResult = {
  kind: API_TYPE_OK
  msg: ''
}

export type AuthResult = {
  kind: API_TYPE_OK
  msg: Response<string>
}

export type UserExistsResponse = {
  kind: API_TYPE_OK
  exists: false
  authType: []
}

export type UserRegisterResponse = {
  kind: API_TYPE_OK
  response: ''
}

export type UserRegisterRequest = commonRequestParamsType & {
  email: string
  f_auth?: string // TODO: need to be removed
  g_auth?: string // TODO: need to be removed
  mobile: string
  password: string
  signup_code: string
  username: string
  firebase_id: string
  firebase_auth: string
  fingerprint_id: string
}

export enum UserLoginType {
  Username = 'username',
  Email = 'email',
  Mobile = 'mobile',
  FBAuth = 'fb_auth',
  GAuth = 'g_auth',
  GameEngine = 'game_engine'
}

export type UserLoginRequest = commonRequestParamsType & {
  auth_token?: string
  firebase_id?: string
  type: UserLoginType
  uuid: string
  fingerprint_id: string
  device_type: string
}

export type UserLoginResponse = {
  kind: API_TYPE_OK
  firebaseId: string
  authType: []
  authToken: string
}

export enum AuthType {
  OTP = 'otp_token',
  Password = 'password'
}

export type configType = 'qa' | 'prod' | 'staging'

export type commonRequestParamsType =
  | {
      app_instance_id: string
      app_type: number
    }
  | {
      ga_client_id: string
    }
  | {}

export type getNewIdTokenFunctionType = () => Promise<string>

export type getDecodedTokenFunctionType = () => Promise<
  | {
      issuedAtTime: string
      expirationTime: string
    }
  | ObjectType
>
