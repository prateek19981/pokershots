import { colors } from '@poker-shots/theme'

export const GameVariants = {
  '1': 'Hold\'em',
  '2': '4 PLO',
  '16': 'OFP',
  '17': '5 PLO',
  '18': 'Texas 6+',
  '20': '6 PLO',
  '21': 'Super Hold\'em'
}

export const GameVariantColorPresets = {
  // 1 - Hold'em
  '1': {
    backgroundColor: colors.palette.blue04
  },
  // 2 - PLO 4
  '2': {
    backgroundColor: colors.palette.redA80
  },
  '16': {
    backgroundColor: colors.palette.green35
  },
  // 17 - PLO 5
  '17': {
    backgroundColor: colors.palette.redC2
  },
  // 18 - Texas 6+
  '18': {
    backgroundColor: colors.palette.green35
  },

  // 20 - 6 PLO
  '20': {
    backgroundColor: colors.palette.green35
  },

  // 21 - Super Hold'em
  '21': {
    backgroundColor: colors.palette.orange15
  }
}