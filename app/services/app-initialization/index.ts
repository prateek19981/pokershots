import React from 'react'
import * as Font from 'expo-font'
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import { ApiService } from '@baazi-games/js-api-services'
import { ErrorHandlerType, LoggerType } from '@poker-shots/utils'
import { API_TOKEN } from '../../config/token'

export interface AppConfigType {
  ErrorHandler: ErrorHandlerType | null
  Logger: LoggerType | null
  Device: any
  init: (params: {
    initApi?: boolean
    Logger?: LoggerType
    ErrorHandler?: ErrorHandlerType
    CustomImage?: React.ReactElement
  }) => Promise<any>
  components: {
    CustomImage?: React.ReactElement
  }
}

export const AppInitialization: AppConfigType = {
  Device: null,
  Logger: null,
  ErrorHandler: null,
  components: {},
  async init({ initApi = true, Logger, ErrorHandler, CustomImage }) {
    if (initApi) {
      ApiService.getInstance(API_TOKEN).init({
        // For API calls pass the token in getInstance method
        commonRequestParams: {}
      })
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
    return await Font.loadAsync({
      ...Ionicons.font,
      ...MaterialCommunityIcons.font
    })
  }
}
