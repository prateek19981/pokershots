import { palette } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

// Styles
export const styles = StyleSheet.create({
  bannerBox: {
    height: 100,
    width: '100%',
    backgroundColor: palette.orange215,
    borderRadius: 16,
    marginTop: 8
  },
  banner: {
    height: 100,
    borderRadius: 16,
    marginTop: 8,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  image: {
    position: 'absolute',
    top: 0, // Distance from the top
    right: 0, // Distance from the right
    width: 100, // Image width
    height: 50 // Image height
  },
  bannerContent: {
    flexDirection: 'column',
    justifyContent: 'space-between'
  },
  bannerButton: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: palette.black000,
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    fontSize: 12
  },
  navigate: {
    backgroundColor: palette.white,
    height: 16,
    width: 16,
    borderRadius: 8,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  bannerTitle: {
    color: palette.black,
    fontSize: 16,
    fontWeight: 'bold'
  },
  bannerSubTitle: {
    color: palette.black,
    fontSize: 10,
    fontWeight: '500'
  },
  bannerImage: {
    height: 100,
    width: 100,
    marginRight: 16
  }
})
