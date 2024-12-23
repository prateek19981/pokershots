import { CardType } from "@poker-shots/assets"

/**
 *
 *
 * @param value
 * @returns
 */
export const addCommasToNumber = (value: number): string => {
  if (typeof value === 'number' && !isNaN(value)) {
    const isNegative = value < 0
    if (isNegative) {
      value = Math.abs(value)
    }

    const [result, decimal] = value.toString().split('.')
    const decimalValue = decimal ? `.${decimal}` : ''
    const others = result.substring(0, result.length - 3)
    let lastThree = result.substring(result.length - 3)
    if (others !== '') lastThree = ',' + lastThree

    const finalValue = others.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree + decimalValue
    return (isNegative ? '-' : '') + finalValue
  }
  return ''
}

/**
   *
   *
   * @param value
   * @param forceFloor
   * @returns
   */
export const addKLCToNumber = (value: number, forceFloor = false): string => {
  let res
  const len = value.toString().length

  if (len === 4 || len === 5) {
    res = Math.abs(value) / 1.0e3
    res = (forceFloor ? Math.floor(res * 100) : Math.round(res * 100)) / 100 + 'K'
  } else if (len === 6 || len === 7) {
    res = Math.abs(value) / 1.0e5
    res = (forceFloor ? Math.floor(res * 100) : Math.round(res * 100)) / 100 + 'L'
  } else {
    res = Math.abs(value) / 1.0e7
    res = (forceFloor ? Math.floor(res * 100) : Math.round(res * 100)) / 100 + 'Cr'
  }

  if (res === '100K' || res === '100.00K') {
    res = '1L'
  } else if (res === '100L' || res === '100.00L') {
    res = '1Cr'
  }

  return res
}

/**
   *
   *
   * @param balance
   * @param bigBlind
   * @param convertToBB
   * @param forceRound
   * @param convertToKLC
   * @returns
   */
export const getFormattedGameBalance = (
  balance: number,
  bigBlind: number,
  convertToBB = true,
  forceRound = false,
  convertToKLC = true
): string | number => {
  bigBlind = bigBlind || 1

  if (convertToBB) {
    if (balance && bigBlind) {
      if (convertToKLC) {
        return (
          addKLCToNumber(balance / bigBlind || 0, forceRound) + 'BB'
        )
      } else {
        return addCommasToNumber(Math.floor(balance / bigBlind || 0)) + 'BB'
      }
    } else {
      return balance ? String(balance) : bigBlind ? '0BB' : '0'
    }
  } else {
    if (balance) {
      if (convertToKLC) {
        return `${addKLCToNumber(balance, forceRound)}`
      } else {
        return `${addCommasToNumber(Math.floor(balance))}`
      }
    } else {
      return '0'
    }
  }
}



export const transformCardMapping = (cards: string[]): CardType[] => {
  const mapping: Record<string, string> = {
    CLUB: 'C',
    DIAMOND: 'D',
    HEART: 'H',
    SPADE: 'S',
  };

  return cards.map((card) => {
    const [suit, rank] = card.split('_');
    return (rank ? rank + mapping[suit] : '') as CardType; // Append the mapped suit to the rank
  });
};