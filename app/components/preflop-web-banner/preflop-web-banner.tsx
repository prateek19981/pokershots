import React from 'react'
import { Text, View } from 'react-native'
import { styles } from './preflop-web-banner.styles'
import { CustomImage } from '../custom-image'
import { PREFLOP_IMAGES } from '../preflop-image-carousel/preflop-image-constants'
import { getImage } from '@poker-shots/assets'

const PreflopWebBanner = () => (
  <View style={styles.container}>
    <Text style={styles.title}>How to use Preflop hand guide?</Text>
    <CustomImage
      source={getImage(PREFLOP_IMAGES.PREFLOP_WEB)}
      style={styles.image}
    />
  </View>
)

export default PreflopWebBanner