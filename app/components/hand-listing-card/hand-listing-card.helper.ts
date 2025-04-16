export const getMaskedHandId = (id) => {
  const numberStr = id.toString()
  if (numberStr.length <= 8) {
    return numberStr
  }
  return numberStr.slice(0, 4) + '...' + numberStr.slice(-4)
}

export const extractNumericValue = (str) => {
  const match = str.match(/-?\d+(\.\d+)?/)
  return match ? parseFloat(match[0]) : 0
}