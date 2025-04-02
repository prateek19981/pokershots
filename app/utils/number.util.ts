import { formatNumber } from '@baazi-games/js-common-utils'

function convertToFloat(str) {
  if (str.includes('.')) {
    return str // Keep the original format if it's a decimal
  }
  return Number(str) // Convert to a number if it's a whole number
}

export const getCommaSeparatedAmount = (text): string => {
  if (!text) return ''
  const transformedString = String(text).split(',').join('')
  const strToNum = convertToFloat(transformedString)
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
