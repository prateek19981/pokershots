import React from 'react'
import { View } from 'react-native'
import { styles } from '../detail-card-banner.style'

interface Props {
  totalBanners: number
  currentIndex: number
}

export const PaginationDots: React.FC<Props> = ({ totalBanners, currentIndex }) => {
  if (totalBanners <= 1) return null

  return (
    <View style={styles.bannerPaginationContainer}>
      {Array.from({ length: totalBanners }, (_, index) => (
        <View
          key={index}
          style={[
            styles.bannerPaginationDot,
            currentIndex === index ? styles.activeBannerPaginationDot : styles.inactiveBannerPaginationDot
          ]}
        />
      ))}
    </View>
  )
}
