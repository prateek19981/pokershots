export const getMaskedHandId = (id) => {
  const numberStr = id.toString()
  if (numberStr.length <= 8) {
    return numberStr
  }
  return numberStr.slice(0, 4) + '...' + numberStr.slice(-4)
}

export const extractNumericValue = (val) => {
  if (typeof val === 'number'){
    return val
  }
  const match = val.match(/-?\d+(\.\d+)?/)
  return match ? parseFloat(match[0]) : 0
}