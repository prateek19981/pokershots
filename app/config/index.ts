import { NativeModules, Platform } from 'react-native'

import packageJson from '../../package.json'

import baseEnvCore from './env'
import { AUTH_ENV } from '../constants'
import { AppConfigType } from './env.type'

function checkIsProd() {
  if (Platform.OS === 'web') {
    // eslint-disable-next-line no-undef
    const webUrl = window.location.href
    if (webUrl?.includes('localhost')) {
      return true
    } else if (webUrl?.includes('dashboard')) {
      return false
    }
    return true
  } else {
    if (NativeModules?.BuildConfig) {
      return NativeModules?.BuildConfig?.MODE === AUTH_ENV.PROD
    } else {
      return true
    }
  }
}

const isProd = checkIsProd()

const { coreEnv } = isProd ? require('./env.prod') : require('./env.test')

const appConfig: AppConfigType = {
  ...baseEnvCore,
  ...coreEnv,
  VERSION_ROW: packageJson.version
}

export const updateDefaultConfig = (configType, customConfig) => {
  const isProd = configType === AUTH_ENV.PROD
  const { coreEnv } = isProd ? require('./env.prod') : require('./env.test')

  const myConfig = {
    ...coreEnv,
    ...customConfig
  }

  Object.keys(myConfig).forEach((key) => {
    appConfig[key] = myConfig[key]
  })
}

export const config = appConfig
