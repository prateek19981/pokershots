import { Image, Platform } from 'react-native'

export const getSource = (image) => {
  if (Platform.OS === 'web') {
    return ({ uri: image, isLocal: true })
  }
  return ({ uri: Image.resolveAssetSource(image).uri, isLocal: true })
}
export const getRemoteSource = (image) => ({ uri: image })
