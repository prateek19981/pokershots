import { formatNumber } from '@baazi-games/js-common-utils'

export const getCommaSeparatedAmount = (text): string => {
  if (!text) return ''
  const transformedString = String(text).split(',').join('')
  const strToNum = parseInt(transformedString)
  const num = isNaN(strToNum) ? 0 : strToNum
  if (num > 0) {
    return formatNumber(num)
  } else {
    return ''
  }
}

/**
 *
 * @param value
 * @param baseValue
 * @returns
 */
export const getPercentage = (value: number, baseValue: number): number => {
  value = Number(value || 0) || 0
  baseValue = Number(baseValue || 1) || 1
  return Math.round((value / baseValue) * 100)
}
