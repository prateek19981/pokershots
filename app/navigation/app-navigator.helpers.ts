import { jwtDecode } from 'jwt-decode'

export const getTokenExpiryTime = (token) => {
  const tokenValue = token.startsWith('Bearer ') ? token.slice(7) : token
  try {
    const decoded = jwtDecode(tokenValue)
    return decoded?.exp * 1000
  } catch (error) {
    console.error('Failed to decode token:', error)
    return Date.now() + 3600000
  }
}