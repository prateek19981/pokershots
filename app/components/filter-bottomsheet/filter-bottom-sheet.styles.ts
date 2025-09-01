import { palette } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'
import {fonts} from '@poker-shots/theme'

export const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'flex-end' },
  group: { flex: 1 },
  groupTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8, color: palette.black },
  optionRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  optionText: { fontSize: 14, color: palette.black },
  checkbox: {
    width: 20, height: 20, borderWidth: 1, borderColor: palette.gray5e,
    marginRight: 12, justifyContent: 'center', alignItems: 'center', borderRadius: 4
  },
  selectedBox: { borderColor: palette.blue04 },
  innerDot: { width: 12, height: 12, backgroundColor: palette.blue04, borderRadius: 3 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  button: { flex: 1, padding: 14, borderRadius: 8, alignItems: 'center', marginHorizontal: 4 },
  resetBtn: { backgroundColor: palette.gray13 },
  applyBtn: { backgroundColor: palette.blue04 },
  resetText: { color: palette.black },
  applyText: { color: palette.white, fontWeight: '600' },
  dataContainer: {
    flex: 1,
    flexDirection: 'row',
    gap: 16
  },
  left: {
    width: '29%',
    paddingLeft: 16,
    height: '100%',
    backgroundColor: palette.greyF2,
    borderColor: 'rgba(255, 255, 255, 0.10)',
  },
  right: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: palette.black,
    fontFamily: fonts.medium,
    padding: 16
  }
})