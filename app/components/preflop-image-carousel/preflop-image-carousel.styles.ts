import { colors } from '@poker-shots/theme'
import { StyleSheet, Dimensions } from 'react-native'

const { width, height } = Dimensions.get('window')
const imageWidth = width - 32
const imageHeight = height * 0.23

export const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 16
  },
  guideTitle: {
    fontSize: 16,
    fontWeight: '600'
  },
  carouselContainer: {
    position: 'relative'
  },
  imageContainer: {
    width: imageWidth,
    height: imageHeight,
    justifyContent: 'center',
    alignItems: 'center'
  },
  image: {
    width: imageWidth,
    height: imageHeight,
    resizeMode: 'cover'
  },
  paginationOverlay: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#B8BFD9',
    opacity: 0.6
  },
  paginationDotActive: {
    backgroundColor: colors.palette.blue04,
    opacity: 1
  }
})