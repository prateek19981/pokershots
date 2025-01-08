import { AppConfig } from '@poker-shots/services'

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
  setEnableLogs: (enable: boolean) => void
  printLogs: (logLevel: LogLevel, message: string[]) => void
  log: (...messages: any[]) => void
  info: (...messages: any[]) => void
  error: (errorMessage: string, error: Error | unknown) => void
  warn: (...messages: any[]) => void
  deleteFiles: () => void
  getLogFiles: () => void
  logsEnabled?: boolean
  isRelease?: boolean
}

export const Logger: LoggerType = {
  log: function (...messages: any[]): void {
    AppConfig.Logger?.log(...messages)
  },
  error: function (errorMessage: string, error: Error | unknown): void {
    AppConfig.Logger?.error(errorMessage, error)
  },
  setEnableLogs: function (enable: boolean): void {
    AppConfig.Logger?.setEnableLogs(enable)
  },
  printLogs: function (logLevel: LogLevel, message: string[]): void {
    AppConfig.Logger?.printLogs(logLevel, message)
  },
  info: function (...messages: any[]): void {
    AppConfig.Logger?.info(...messages)
  },
  warn: function (...messages: any[]): void {
    AppConfig.Logger?.warn(...messages)
  },
  deleteFiles: function (): void {
    AppConfig.Logger?.deleteFiles()
  },
  getLogFiles: function (): void {
    AppConfig.Logger?.getLogFiles()
  },
  logsEnabled: AppConfig.Logger?.logsEnabled,
  isRelease: AppConfig.Logger?.isRelease
}
