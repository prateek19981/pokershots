import { View } from 'react-native'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import { styles } from '../detail-card-banner.style'

const PaginationDot = ({ index, isActive, onPress }) => (
  <TouchableWithoutFeedback onPress={() => onPress?.(index)}>
    <View style={[styles.bannerPaginationDot, isActive ? styles.activeBannerPaginationDot : styles.inactiveBannerPaginationDot]} />
  </TouchableWithoutFeedback>
)

export const PaginationDots = ({ total, currentIndex, onDotPress }) => (
  <View style={styles.bannerPaginationContainer}>
    {Array.from({ length: total }, (_, index) => (
      <PaginationDot key={index} index={index} isActive={currentIndex === index} onPress={onDotPress} />
    ))}
  </View>
)
