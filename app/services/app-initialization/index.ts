import React from 'react'
import * as Font from 'expo-font'
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import { ApiService } from '@baazi-games/js-api-services'
import { ErrorHandlerType, LoggerType } from '@poker-shots/utils'

export interface AppConfigType {
  ErrorHandler: ErrorHandlerType | null
  Logger: LoggerType | null
  Device: any
  userId: number
  init: (params: {
    initApi?: boolean
    Logger?: LoggerType
    ErrorHandler?: ErrorHandlerType
    CustomImage?: React.ReactElement
    userId?: number
    partnerName?: string
    extraConfig?: Record<string, any>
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
  async init({ initApi = true, Logger, ErrorHandler, CustomImage, userId, partnerName, extraConfig }) {
    if (initApi) {
      const token =
        'eyJhbGciOiJSUzI1NiIsImtpZCI6ImEwODA2N2Q4M2YwY2Y5YzcxNjQyNjUwYzUyMWQ0ZWZhNWI2YTNlMDkiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiSG9sYTQ3IiwiY3N0X3VpZCI6IjQwNDUyNzEiLCJjc3RfcGFydG5lcl9pZCI6MTAwMDEsImNzdF9zZiI6NCwiY3N0X2F1dGhfdHlwZSI6ImxvZ2luIiwiY3N0X2RfaWQiOiI4MDA1MDdwMTcxODAwNzk1MjI1NCIsImNzdF91bmFtZSI6IkhvbGE0NyIsImlzcyI6Imh0dHBzOi8vc2VjdXJldG9rZW4uZ29vZ2xlLmNvbS9wb2tlcmJhYXppLTI5ZjZiIiwiYXVkIjoicG9rZXJiYWF6aS0yOWY2YiIsImF1dGhfdGltZSI6MTcxODAwNzk1NSwidXNlcl9pZCI6IjQwNDUyNzEiLCJzdWIiOiI0MDQ1MjcxIiwiaWF0IjoxNzQyMzc5NTgzLCJleHAiOjE3NDIzODMxODMsImVtYWlsIjoicnVwYW5zaHVzaGFybWF4QGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJwaG9uZV9udW1iZXIiOiIrOTE5ODExODk2NjAyIiwiZmlyZWJhc2UiOnsiaWRlbnRpdGllcyI6eyJlbWFpbCI6WyJydXBhbnNodXNoYXJtYXhAZ21haWwuY29tIl0sInBob25lIjpbIis5MTk4MTE4OTY2MDIiXX0sInNpZ25faW5fcHJvdmlkZXIiOiJjdXN0b20ifX0.LmLH8ldMDHsvpM2yrmfCxnwwJhfX50fMk9my6AJwHITTm9qzkv8o77ILVTXHVZaMLhPkaXeohK1317gLviAu9-Mckiv95rMmF6Y0S2RTNWDvL11DM_xsulE4SbwbC6KXLoE1iwnzErW1iF3XP90ZMtD7-ydjOrTQRsH60Xc9FG7UrZ2OpBtNHpRVst9hUKnzl5bz-6RIWlT6OZTsu4WMxfkKNI9zlmCfDi37C1mZ3F3HQKwh92uk_f8y5ZoUFTQYMd0W8lr_Qhqyi-LlOqOVKUU6viUj2TwcOPfBoLeEYAnvd14BwXqae_Cr7rdCpwpy3A2trPtAF6FIeD0AeYCHUw'
      ApiService.getInstance(token).init({
        // For API calls pass the token in getInstance method
        commonRequestParams: {}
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
    return await Font.loadAsync({
      ...Ionicons.font,
      ...MaterialCommunityIcons.font
    })
  }
}
