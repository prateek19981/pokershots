import { ERROR_CODES, GENERAL_ERROR_CODES, TOKEN_ERROR_CODES } from './api-error-code'
import axios from 'axios'

export interface ERROR_MSG {
  kind: string
  errorMsg: string
}

export class APIError extends Error {
  code: number

  constructor(message: string, code?: number) {
    super(message)
    this.name = 'APIError'
    this.code = code || ERROR_CODES.CUSTOM_API_DEFAULT_ERROR
  }

  toString() {
    return `${this.name} - ${this.code} - ${this.message}`
  }
}

export type GeneralApiProblem = ERROR_MSG

/**
 * Attempts to get a common cause of problems from an account-api-invokes response.
 * @param data The account-api-invokes response.
 */
export function getGeneralApiProblem(data): GeneralApiProblem {
  if (axios.isCancel(data)) {
    throw new APIError(
      'Unable to connect to the internet. Please check your internet connection',
      ERROR_CODES.CUSTOM_API_TIMEOUT_ERROR,
    )
  } else if (data instanceof Error) {
    // This is an exception object. No need to handle this.
    throw new APIError(data.message, ERROR_CODES.CUSTOM_API_DEFAULT_ERROR)
  }

  const { error } = data || {}
  const { code, message, details } = (error && (error[0] || error)) || data
  if (GENERAL_ERROR_CODES.includes(code)) {
    console.info('TODO: Show Notification Toast')
  }
  if (TOKEN_ERROR_CODES.includes(code)) {
    console.info('TODO: Logout the user')
  }
  throw new APIError(message || details, code)
}
