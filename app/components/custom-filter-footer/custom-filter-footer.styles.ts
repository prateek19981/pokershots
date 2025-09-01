import { palette } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'
import { fonts } from '@poker-shots/theme'

export const styles = StyleSheet.create({
  footerContainer: {
    flex:1,
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
    backgroundColor: palette.white || '#ffffff',
    borderTopWidth: 1,
    borderTopColor: palette.gray03 || '#e0e0e0',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 1000,
    // Shadow for iOS
    shadowColor: '#000',
    height: 68,
    shadowOffset: {
      width: 0,
      height: -2
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    // Elevation for Android
    elevation: 5
  },
  dateRangeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 8,
    flex: 1,
    marginRight: 12,
    fontSize: 10,
    fontFamily: fonts.regular
  },
  calendarIcon: {
    marginRight: 8
  },
  dateTextContainer: {
    flex: 1
  },
  durationLabel: {
    fontSize: 10,
    color: palette.grey7C,
    fontWeight: '500',
    lineHeight: 12
  },
  dateRangeText: {
    fontSize: 14,
    color: palette.primaryBlue,
    fontWeight: '500',
    lineHeight: 16,
    fontFamily: fonts.regular
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.blue04 || '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 80,
    justifyContent: 'center'
  },
  filterIcon: {
    marginRight: 6
  },
  filterText: {
    color: palette.white || '#ffffff',
    fontSize: 14,
    fontWeight: '500'
  },
  dateIconContainer: {
    width: 32,
    height: 32,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
    borderRadius: 8,
    backgroundColor: palette.blueF4
  },
  dateRangeContainer: {
    flex: 1,
    flexDirection: 'row',
    gap: 4

  }
})