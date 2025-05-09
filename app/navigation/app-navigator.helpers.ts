import { Api, AppConfig } from '@poker-shots/services'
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

export const fetchUserData = async () => {
  const result = await Api.getUserInfo({})
  const userData = result?.response?.data?.[0]
  if (userData && userData.user_id) {
    AppConfig.userId = userData.user_id
  }
  return userData
}