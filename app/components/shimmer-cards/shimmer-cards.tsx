import { StyleSheet, View } from 'react-native'
import { CustomShimmerPlaceholder } from '../shimmer-placeholder'
import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'

const styles = StyleSheet.create({
  shimmerContainerStyles: {
    flexDirection: 'row',
    width: '100%',
    paddingVertical: 20,
    backgroundColor: colors.palette.white,
    marginBottom: 20,
    padding: 16,
    justifyContent: 'space-around',
    alignItems: 'center',
    gap: 16
  },

  shimmerColStyles: {
    flexDirection: 'column',
    gap: 16
  },

  shimmerInnerContainer: {
    height: 87,
    width: Device.screenWidth / 2 - 32,
    borderRadius: 8
  },

  ListShimmerInnerContainer: {
    height: 87,
    width: Device.screenWidth - 32,
    borderRadius: 8
  }
})

export const ShimmerCardLoader = () => <View style={styles.shimmerContainerStyles}>
  <View style={styles.shimmerColStyles}>
    <CustomShimmerPlaceholder containerStyle={styles.shimmerInnerContainer} style={styles.shimmerInnerContainer} />
    <CustomShimmerPlaceholder containerStyle={styles.shimmerInnerContainer} style={styles.shimmerInnerContainer} />
  </View>
  <View style={styles.shimmerColStyles}>
    <CustomShimmerPlaceholder containerStyle={styles.shimmerInnerContainer} style={styles.shimmerInnerContainer} />
    <CustomShimmerPlaceholder containerStyle={styles.shimmerInnerContainer} style={styles.shimmerInnerContainer} />
  </View>
</View>

export const ListShimmerCardLoader = () => (
  <View style={styles.shimmerContainerStyles}>
    <View style={styles.shimmerColStyles}>
      <CustomShimmerPlaceholder containerStyle={styles.ListShimmerInnerContainer} style={styles.ListShimmerInnerContainer} />
      <CustomShimmerPlaceholder containerStyle={styles.ListShimmerInnerContainer} style={styles.ListShimmerInnerContainer} />
    </View>
  </View>
)