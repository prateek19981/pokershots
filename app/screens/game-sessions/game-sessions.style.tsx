import { colors } from 'app/theme/colors'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  mainContainer: {flex: 1},
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: colors.palette.grey8F8
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16
  },
  listContainer: {
    paddingBottom: 16
  },
  sessionItem: {
    padding: 16,
    marginBottom: 12,
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    shadowColor: colors.palette.black00,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2
  },
  sessionTitle: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  sessionStatus: {
    fontSize: 14,
    color: colors.palette.gray5e,
    marginTop: 4
  },
  button: {
    marginTop: 16,
    backgroundColor: colors.palette.blue04,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center'
  },
  buttonText: {
    color: colors.palette.white,
    fontSize: 16,
    fontWeight: 'bold'
  }
})
