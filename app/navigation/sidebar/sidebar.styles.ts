import { StyleSheet, Dimensions, Platform } from 'react-native'
import { colors } from '@poker-shots/theme'
import { fonts } from '@poker-shots/theme'

const { height } = Dimensions.get('window')

export const styles = StyleSheet.create({
  sidebarContainer: {
    flex: 1,
    flexDirection: 'row',
    maxWidth: 304,
    height: height,
    backgroundColor: colors.palette.white,
    paddingTop: 24,
    boxShadow: '4px 0px 12px rgba(0, 0, 0, 0.04)'
  },
  scrollContent: {
    flexGrow: 1
  },
  logoContainer: {
    flexDirection: 'row',
    paddingBottom: 52,
    paddingLeft: 46
  },
  logoText: {
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: 0.6,
    color: colors.palette.blue67,
    marginLeft: 16,
    alignSelf: 'center'
  },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 32,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8
  },
  expandedSection: {
    backgroundColor: colors.palette.blueF4
  },
  activeSection: {
    backgroundColor: colors.palette.blue04
  },
  activeSectionText: {
    color: colors.palette.white
  },
  activeExpandableSection: {
    color: colors.palette.blue04
  },
  sectionText: {
    color: colors.palette.grey646,
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 8,
    alignSelf: 'center'
  },
  arrowContainer: {
    marginLeft: 8,
    marginRight: 16
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 32
  },
  expandedItem: {
    backgroundColor: colors.palette.blueF4
  },
  activeItem: {
    backgroundColor: colors.palette.blue04
  },
  activeSubmenu: {
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    marginLeft: 32,
    paddingLeft: 0,
    backgroundColor: colors.palette.blue04
  },
  menuItemText: {
    fontSize: 14,
    marginLeft: 10,
    alignSelf: 'center',
    fontWeight: '500',
    color: colors.palette.grey646,
    fontFamily: fonts.medium
  },
  activeItemText: {
    color: colors.palette.white,
    fontWeight: '500'
  },
  icon: {
    width: 24,
    height: 24
  },
  logo: {
    width: 40,
    height: 40,
    backgroundColor: colors.palette.blue67,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8
  },
  textContainer: {
    flexDirection: 'row'
  },

  LastItem: {
    paddingBottom: 7
  },
  submenuContainer: {
    backgroundColor: colors.palette.blueF4,
    gap: 12,
    paddingBottom: 12
  },
  subMenuItem: {
    flexDirection: 'row'
  },
  iconContainer: {
    padding: 8,
    paddingLeft: 24
  },
  expandableSection: {
    marginLeft: 0,
    paddingLeft: 32,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0
  },
  menuItemsContainer: {
    gap: 16
  },
  padBottom: {
    // paddingBottom: 20,
    // border: '1px solid red'
    // marginBottom: 10
  }
})
