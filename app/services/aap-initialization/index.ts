import { ApiService } from '@baazi-games/js-api-services'
import { config } from '@baazi-games/poker-shots/config'
import { API_TOKEN } from 'token'
import * as Font from 'expo-font'
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'

const apiLogger = {
  log: (message: string): void => {
  },
  error: (message: string): void => {
  },
  onRequest: (): void => {
  },
  onResponse: (): void => {
  }
}

interface User {
  [key: string]: any
  id?: string | number
  ip_address?: string
  email?: string
  username?: string
  segment?: string
}

export enum ErrorSeverity {
  LOW,
  MODERATE,
  HIGH,
}

export interface ErrorHandlerType {
  setUser: (user: User) => void
  error: (err: Error, errorType?: string) => void
  addBreadcrumb: (message: string, severity?: ErrorSeverity) => void
  isEnable: boolean
}

interface CustomOptions {
  errorHandler: ErrorHandlerType
  isRelease: boolean
}

export declare enum LogLevel {
  Debug = 0,
  Info = 1,
  Warning = 2,
  Error = 3
}

export interface LoggerType {
  init: (customOptions: CustomOptions) => void
  setEnableLogs: (enable: boolean) => void
  printLogs: (logLevel: LogLevel, message: string[]) => void
  log: (...messages: any[]) => void
  info: (...messages: any[]) => void
  error: (errorMessage: string, error: Error | unknown) => void
  warn: (...messages: any[]) => void
  deleteFiles: () => void
  getLogFiles: () => void
  logsEnabled: boolean
  isRelease: boolean
  ErrorHandler: ErrorHandlerType | undefined
}

export interface AppConfigType {
  ErrorHandler: ErrorHandlerType | null
  Logger: LoggerType | null
  Device: any
  init: (params: any) => Promise<any>
}

export const AppInitialization: AppConfigType = {
  Device: null,
  Logger: null,
  ErrorHandler: null,

  async init({ getNewFirebaseToken, getDecodedTokenResult }) {
    // TODO @Ayush @pankaj hard coded token to removed from here.
    ApiService.getInstance(API_TOKEN).init({
      configType: config.AUTH_ENV,
      config,
      commonRequestParams: { app_type: 'app_type' }, // TODO: Replace this
      logger: apiLogger,
      getDecodedToken: getDecodedTokenResult,
      getNewIdToken: getNewFirebaseToken
    })

    return await Font.loadAsync({
      ...Ionicons.font,
      ...MaterialCommunityIcons.font
    })

  }
}
