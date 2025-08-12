/**
 * Common JS functions
 *
 */

import { ApiService } from '@baazi-games/js-api-services'
import { Device } from '@poker-shots/utils'
/**
 *
 * @param fn The function which needs to be debounced
 * @param delay The number of milliseconds to wait
 * @returns What the function will return
 */

export const debounce = <T extends (...args: any[]) => void>(fn: T, delay: number): ((...args: Parameters<T>) => void) => {
  let timer: ReturnType<typeof setTimeout>
  return (...args: Parameters<T>): void => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

export const getIsWeb = (): boolean => Device.isWeb

export const getToken = (): string =>
  getIsWeb() ? localStorage.getItem('authToken') || '' : ApiService.getInstance().getAuthToken().split(' ')[1]

export const openCareerPageForWeb = ({ userId }) =>
  window.parent?.postMessage(
    {
      type: 'OPEN_EXT_WINDOW',
      eventName: 'CAREER_DETAILS',
      eventParams: { tabIndex: 2, subTabKey: 'poy25', userId: userId }
    },
    '*'
  )

export const getCurrentTimeStamp = (): number => Date.now()
