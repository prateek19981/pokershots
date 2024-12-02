import { NativeModules } from 'react-native'

import packageJson from '../../package.json'

import baseEnvCore from './env'
import { AUTH_ENV } from '../constants'

const isProd = NativeModules?.BuildConfig?.MODE === AUTH_ENV.PROD

const { coreEnv } = isProd ? require('./env.prod') : require('./env.test')

let  appConfig: AppConfigType = {
  ...baseEnvCore,
  ...coreEnv,
  VERSION_ROW: packageJson.version,
}


export const updateDefaultConfig = (configType, customConfig) => {
  const isProd = configType === AUTH_ENV.PROD
  const { coreEnv } = isProd ? require('./env.prod') : require('./env.test')

  const myConfig = {
    ...coreEnv,
    ...customConfig,
  }

  Object.keys(myConfig).forEach((key) => {
    appConfig[key] = myConfig[key]
  })
}

export const config =  appConfig
