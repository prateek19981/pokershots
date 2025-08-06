import { StyleSheet } from 'react-native'
import { colors } from '@poker-shots/theme'
import { getIsWeb } from '@poker-shots/utils'

// Add this to your component file
export const styles = StyleSheet.create({
  winnerContainer: {
    backgroundColor: getIsWeb() ? 'transparent' : colors.palette.orange100,
    borderRadius: 24,
    height: 24,
    paddingVertical: 4,
    marginVertical: 16
  },
  winnerContent: {
    flexDirection: getIsWeb() ? 'column' : 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
  winnerLabel: {
    fontSize: 12,
    color: colors.palette.black00,
    fontWeight: '400'
  },
  winnerUsername: {
    fontSize: 12,
    color: colors.palette.black00,
    fontWeight: '500'
  },
  winnerAvatarContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    overflow: 'hidden',
    marginHorizontal: 4
  },
  winnerAvatar: {
    width: '100%',
    height: '100%'
  },
  moreButton: {
    marginVertical: 1,
    marginLeft: 4,
    paddingVertical: 1,
    paddingHorizontal: 4,
    backgroundColor: colors.palette.white,
    height: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.palette.blue67
  },
  moreButtonText: {
    fontSize: 10,
    color: colors.palette.blue67,
    fontWeight: '500',
    lineHeight: 12
  }
})