import { CLASSIFY_NUMBERS } from '../components/performance-analysis/chart-section/chart-section.const'
export const classifyNumbers = (arr: any[]) => {
  if (arr.every(num => num >= 0)) {
    return CLASSIFY_NUMBERS.allPositive
  } else if (arr.every(num => num < 0)) {
    return CLASSIFY_NUMBERS.allNegative
  } else {
    return CLASSIFY_NUMBERS.mixed
  }
}
