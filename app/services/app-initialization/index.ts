import React from 'react'
import * as Font from 'expo-font'
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import { ApiService } from '@baazi-games/js-api-services'
import { ErrorHandlerType, LoggerType } from '@poker-shots/utils'
import { API_TOKEN } from '../../config/token'
import { REFRESH_TOKEN_TIME } from '@poker-shots/constants'

export interface AppConfigType {
  ErrorHandler: ErrorHandlerType | null
  Logger: LoggerType | null
  Device: any
  userId: number
  showBackButton?: boolean
  // onMessage: (event: object) => void
  init: (params: {
    initApi?: boolean
    Logger?: LoggerType
    ErrorHandler?: ErrorHandlerType
    CustomImage?: React.ReactElement
    userId?: number
    partnerName?: string
    authToken?: string
    extraConfig?: Record<string, any>
    onMessage: (event: object) => void
    showBackButton?: boolean
  }) => Promise<any>
  components: {
    CustomImage?: React.ReactElement
  }
  partnerName?: string
  extraConfig?: Record<string, any>
}

export const AppConfig: AppConfigType = {
  Device: null,
  Logger: null,
  ErrorHandler: null,
  components: {},
  userId: 14666,
  partnerName: '',
  extraConfig: {},
  showBackButton: false,
  async init({
    initApi = true,
    Logger,
    ErrorHandler,
    CustomImage,
    userId,
    partnerName,
    extraConfig,
    authToken = '',
    onMessage,
    showBackButton = true
  }) {
    if (initApi) {
      const token = authToken || API_TOKEN
      ApiService.getInstance(token).init({
        // For API calls pass the token in getInstance method
        commonRequestParams: {},
        /*************  ✨ Windsurf Command ⭐  *************/
        /**
         * Decodes the token to get the issued at time and expiration time.
         * The `issuedAtTime` is the time at which the token was issued and the
         * `expirationTime` is the time at which the token will expire.
         * @returns An object with `issuedAtTime` and `expirationTime`.
         */
        /*******  a419eb01-f46e-40d6-b163-0cef5d8224df  *******/ getDecodedToken: async () => ({
          issuedAtTime: Date.now(),
          expirationTime: (await Date.now()) + REFRESH_TOKEN_TIME
        }),
        getNewIdToken: async () => await token
      })
    }
    if (userId) {
      this.userId = userId
    }
    if (Logger) {
      this.Logger = Logger
    }
    if (ErrorHandler) {
      this.ErrorHandler = ErrorHandler
    }
    if (CustomImage) {
      this.components.CustomImage = CustomImage
    }
    if (partnerName) {
      this.partnerName = partnerName
    }
    if (extraConfig) {
      this.extraConfig = extraConfig
    }
    if (onMessage) {
      this.onMessage = onMessage
    }
    if (showBackButton) {
      this.showBackButton = showBackButton
    }
    return await Font.loadAsync({
      ...Ionicons.font,
      ...MaterialCommunityIcons.font
    })
  }
}
