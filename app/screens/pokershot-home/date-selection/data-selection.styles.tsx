import { colors } from 'app/theme/colors'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: colors.palette.white
  },
  dateInfo: {
    flex: 1
  },
  toggle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    backgroundColor: colors.palette.white
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.palette.black
  },
  subtitle: {
    fontSize: 14,
    color: colors.palette.greyA6A,
    marginTop: 4
  },
  options: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  optionButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 6,
    paddingRight: 6,
    paddingLeft: 6,
    borderRadius: 20,
    marginRight: 8
  },
  optionButtonOutline: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.palette.greyA6A,
    borderRadius: 20
  },
  activeButton: {
    backgroundColor: colors.palette.blue06
  },
  inactiveButton: {
    backgroundColor: colors.palette.greyB0B
  },
  activeOutlineButton: {
    borderColor: colors.palette.blue04
  },
  optionText: {
    fontSize: 14,
    color: colors.palette.white,
    fontWeight: 'bold',
    paddingHorizontal: 3
  },
  activeText: {
    color: colors.palette.white
  },
  inactiveText: {
    color: colors.palette.white
  },
  optionTextOutline: {
    fontSize: 14,
    color: colors.palette.greyB0B,
    fontWeight: 'bold',
    marginLeft: 8
  },
  activeOutlineText: {
    color: colors.palette.blue04
  }
})
