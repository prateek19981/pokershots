import { getRemoteSource, getSource } from '@poker-shots/utils'
import { STATIC_IMAGE_CONFIG_BASE_URL } from './images-poker-shots'

export const AllDecks = ['classic', 'bigFoot', 'fourColor', 'fullColor', 'tabIcons'] as const
export type DeckType = (typeof AllDecks)[number]
export const AllCards = [
  'CBH',
  'folded',
  'CB',
  '2C',
  '3C',
  '4C',
  '5C',
  '6C',
  '7C',
  '8C',
  '9C',
  'TC',
  '10C',
  'AC',
  'JC',
  'KC',
  'QC',
  '2D',
  '3D',
  '4D',
  '5D',
  '6D',
  '7D',
  '8D',
  '9D',
  'TD',
  '10D',
  'AD',
  'JD',
  'KD',
  'QD',
  '2H',
  '3H',
  '4H',
  '5H',
  '6H',
  '7H',
  '8H',
  '9H',
  'TH',
  '10H',
  'AH',
  'JH',
  'KH',
  'QH',
  '2S',
  '3S',
  '4S',
  '5S',
  '6S',
  '7S',
  '8S',
  '9S',
  'TS',
  '10S',
  'AS',
  'JS',
  'KS',
  'QS',
  'OC',
  'OD',
  'OS',
  'OH',
  ''
] as const
export type CardType = (typeof AllCards)[number]

export const AllCardFans = [2, 3, 4, 5, 6] as const
export type CardFanType = (typeof AllCardFans)[number]

const getClassicCardImageResource = (cardType: CardType) => {
  switch (cardType) {
    case 'folded':
    case 'CB':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/back/back-1.webp`)
    case 'CBH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/back/back-hand-history.webp`)
    case 'OC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/open/OC.webp`)
    case '2C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/2C.webp`)
    case '3C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/3C.webp`)
    case '4C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/4C.webp`)
    case '5C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/5C.webp`)
    case '6C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/6C.webp`)
    case '7C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/7C.webp`)
    case '8C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/8C.webp`)
    case '9C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/9C.webp`)
    case '10C':
    case 'TC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/10C.webp`)
    case 'AC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/AC.webp`)
    case 'JC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/JC.webp`)
    case 'KC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/KC.webp`)
    case 'QC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/QC.webp`)

    case 'OD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/open/OD.webp`)
    case '2D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/2D.webp`)
    case '3D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/3D.webp`)
    case '4D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/4D.webp`)
    case '5D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/5D.webp`)
    case '6D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/6D.webp`)
    case '7D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/7D.webp`)
    case '8D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/8D.webp`)
    case '9D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/9D.webp`)
    case '10D':
    case 'TD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/10D.webp`)
    case 'AD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/AD.webp`)
    case 'JD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/JD.webp`)
    case 'KD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/KD.webp`)
    case 'QD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/QD.webp`)

    case 'OH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/open/OH.webp`)
    case '2H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/2H.webp`)
    case '3H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/3H.webp`)
    case '4H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/4H.webp`)
    case '5H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/5H.webp`)
    case '6H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/6H.webp`)
    case '7H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/7H.webp`)
    case '8H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/8H.webp`)
    case '9H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/9H.webp`)
    case '10H':
    case 'TH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/10H.webp`)
    case 'AH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/AH.webp`)
    case 'JH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/JH.webp`)
    case 'KH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/KH.webp`)
    case 'QH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/QH.webp`)

    case 'OS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/open/OS.webp`)
    case '2S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/2S.webp`)
    case '3S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/3S.webp`)
    case '4S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/4S.webp`)
    case '5S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/5S.webp`)
    case '6S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/6S.webp`)
    case '7S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/7S.webp`)
    case '8S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/8S.webp`)
    case '9S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/9S.webp`)
    case '10S':
    case 'TS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/10S.webp`)
    case 'AS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/AS.webp`)
    case 'JS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/JS.webp`)
    case 'KS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/KS.webp`)
    case 'QS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-1/QS.webp`)
    default:
      return null
  }
}

const getBigFootCardImageResource = (cardType: CardType) => {
  switch (cardType) {
    case 'folded':
    case 'CB':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/back/back-2.webp`)
    case '2C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/2C.webp`)
    case '3C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/3C.webp`)
    case '4C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/4C.webp`)
    case '5C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/5C.webp`)
    case '6C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/6C.webp`)
    case '7C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/7C.webp`)
    case '8C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/8C.webp`)
    case '9C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/9C.webp`)
    case '10C':
    case 'TC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/10C.webp`)
    case 'AC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/AC.webp`)
    case 'JC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/JC.webp`)
    case 'KC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/KC.webp`)
    case 'QC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/QC.webp`)

    case '2D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/2D.webp`)
    case '3D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/3D.webp`)
    case '4D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/4D.webp`)
    case '5D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/5D.webp`)
    case '6D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/6D.webp`)
    case '7D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/7D.webp`)
    case '8D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/8D.webp`)
    case '9D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/9D.webp`)
    case '10D':
    case 'TD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/10D.webp`)
    case 'AD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/AD.webp`)
    case 'JD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/JD.webp`)
    case 'KD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/KD.webp`)
    case 'QD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/QD.webp`)

    case '2H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/2H.webp`)
    case '3H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/3H.webp`)
    case '4H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/4H.webp`)
    case '5H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/5H.webp`)
    case '6H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/6H.webp`)
    case '7H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/7H.webp`)
    case '8H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/8H.webp`)
    case '9H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/9H.webp`)
    case '10H':
    case 'TH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/10H.webp`)
    case 'AH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/AH.webp`)
    case 'JH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/JH.webp`)
    case 'KH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/KH.webp`)
    case 'QH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/QH.webp`)

    case '2S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/2S.webp`)
    case '3S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/3S.webp`)
    case '4S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/4S.webp`)
    case '5S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/5S.webp`)
    case '6S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/6S.webp`)
    case '7S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/7S.webp`)
    case '8S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/8S.webp`)
    case '9S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/9S.webp`)
    case '10S':
    case 'TS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/10S.webp`)
    case 'AS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/AS.webp`)
    case 'JS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/JS.webp`)
    case 'KS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/KS.webp`)
    case 'QS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-2/QS.webp`)
    default:
      return null
  }
}

const getFourColorCardImageResource = (cardType: CardType) => {
  switch (cardType) {
    case 'folded':
    case 'CB':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/back/back-3.webp`)
    case '2C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/2C.webp`)
    case '3C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/3C.webp`)
    case '4C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/4C.webp`)
    case '5C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/5C.webp`)
    case '6C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/6C.webp`)
    case '7C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/7C.webp`)
    case '8C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/8C.webp`)
    case '9C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/9C.webp`)
    case '10C':
    case 'TC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/10C.webp`)
    case 'AC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/AC.webp`)
    case 'JC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/JC.webp`)
    case 'KC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/KC.webp`)
    case 'QC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/QC.webp`)

    case '2D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/2D.webp`)
    case '3D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/3D.webp`)
    case '4D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/4D.webp`)
    case '5D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/5D.webp`)
    case '6D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/6D.webp`)
    case '7D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/7D.webp`)
    case '8D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/8D.webp`)
    case '9D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/9D.webp`)
    case '10D':
    case 'TD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/10D.webp`)
    case 'AD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/AD.webp`)
    case 'JD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/JD.webp`)
    case 'KD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/KD.webp`)
    case 'QD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/QD.webp`)

    case '2H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/2H.webp`)
    case '3H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/3H.webp`)
    case '4H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/4H.webp`)
    case '5H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/5H.webp`)
    case '6H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/6H.webp`)
    case '7H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/7H.webp`)
    case '8H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/8H.webp`)
    case '9H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/9H.webp`)
    case '10H':
    case 'TH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/10H.webp`)
    case 'AH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/AH.webp`)
    case 'JH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/JH.webp`)
    case 'KH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/KH.webp`)
    case 'QH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/QH.webp`)

    case '2S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/2S.webp`)
    case '3S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/3S.webp`)
    case '4S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/4S.webp`)
    case '5S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/5S.webp`)
    case '6S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/6S.webp`)
    case '7S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/7S.webp`)
    case '8S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/8S.webp`)
    case '9S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/9S.webp`)
    case '10S':
    case 'TS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/10S.webp`)
    case 'AS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/AS.webp`)
    case 'JS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/JS.webp`)
    case 'KS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/KS.webp`)
    case 'QS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-3/QS.webp`)
    default:
      return null
  }
}

const getFullColorCardImageResource = (cardType: CardType) => {
  switch (cardType) {
    case 'folded':
    case 'CB':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/back/back-4.webp`)
    case '2C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/2C.webp`)
    case '3C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/3C.webp`)
    case '4C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/4C.webp`)
    case '5C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/5C.webp`)
    case '6C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/6C.webp`)
    case '7C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/7C.webp`)
    case '8C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/8C.webp`)
    case '9C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/9C.webp`)
    case '10C':
    case 'TC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/10C.webp`)
    case 'AC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/AC.webp`)
    case 'JC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/JC.webp`)
    case 'KC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/KC.webp`)
    case 'QC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/QC.webp`)

    case '2D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/2D.webp`)
    case '3D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/3D.webp`)
    case '4D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/4D.webp`)
    case '5D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/5D.webp`)
    case '6D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/6D.webp`)
    case '7D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/7D.webp`)
    case '8D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/8D.webp`)
    case '9D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/9D.webp`)
    case '10D':
    case 'TD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/10D.webp`)
    case 'AD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/AD.webp`)
    case 'JD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/JD.webp`)
    case 'KD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/KD.webp`)
    case 'QD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/QD.webp`)

    case '2H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/2H.webp`)
    case '3H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/3H.webp`)
    case '4H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/4H.webp`)
    case '5H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/5H.webp`)
    case '6H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/6H.webp`)
    case '7H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/7H.webp`)
    case '8H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/8H.webp`)
    case '9H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/9H.webp`)
    case '10H':
    case 'TH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/10H.webp`)
    case 'AH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/AH.webp`)
    case 'JH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/JH.webp`)
    case 'KH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/KH.webp`)
    case 'QH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/QH.webp`)

    case '2S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/2S.webp`)
    case '3S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/3S.webp`)
    case '4S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/4S.webp`)
    case '5S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/5S.webp`)
    case '6S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/6S.webp`)
    case '7S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/7S.webp`)
    case '8S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/8S.webp`)
    case '9S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/9S.webp`)
    case '10S':
    case 'TS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/10S.webp`)
    case 'AS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/AS.webp`)
    case 'JS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/JS.webp`)
    case 'KS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/KS.webp`)
    case 'QS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/line/deck-4/QS.webp`)
    default:
      return null
  }
}

const getTabIconsCardImageResource = (cardType: CardType) => {
  switch (cardType) {
    case 'folded':
    case 'CB':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/back/back-1.webp`)
    case '2C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/2C.webp`)
    case '3C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/3C.webp`)
    case '4C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/4C.webp`)
    case '5C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/5C.webp`)
    case '6C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/6C.webp`)
    case '7C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/7C.webp`)
    case '8C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/8C.webp`)
    case '9C':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/9C.webp`)
    case '10C':
    case 'TC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/10C.webp`)
    case 'AC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/AC.webp`)
    case 'JC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/JC.webp`)
    case 'KC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/KC.webp`)
    case 'QC':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/QC.webp`)

    case '2D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/2D.webp`)
    case '3D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/3D.webp`)
    case '4D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/4D.webp`)
    case '5D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/5D.webp`)
    case '6D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/6D.webp`)
    case '7D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/7D.webp`)
    case '8D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/8D.webp`)
    case '9D':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/9D.webp`)
    case '10D':
    case 'TD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/10D.webp`)
    case 'AD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/AD.webp`)
    case 'JD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/JD.webp`)
    case 'KD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/KD.webp`)
    case 'QD':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/QD.webp`)

    case '2H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/2H.webp`)
    case '3H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/3H.webp`)
    case '4H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/4H.webp`)
    case '5H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/5H.webp`)
    case '6H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/6H.webp`)
    case '7H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/7H.webp`)
    case '8H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/8H.webp`)
    case '9H':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/9H.webp`)
    case '10H':
    case 'TH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/10H.webp`)
    case 'AH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/AH.webp`)
    case 'JH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/JH.webp`)
    case 'KH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/KH.webp`)
    case 'QH':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/QH.webp`)

    case '2S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/2S.webp`)
    case '3S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/3S.webp`)
    case '4S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/4S.webp`)
    case '5S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/5S.webp`)
    case '6S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/6S.webp`)
    case '7S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/7S.webp`)
    case '8S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/8S.webp`)
    case '9S':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/9S.webp`)
    case '10S':
    case 'TS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/10S.webp`)
    case 'AS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/AS.webp`)
    case 'JS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/JS.webp`)
    case 'KS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/KS.webp`)
    case 'QS':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/tab/QS.webp`)
    default:
      return null
  }
}

const getCardImageResource = (deckType: DeckType, cardType: CardType) => {
  switch (deckType) {
    case 'classic':
      return getClassicCardImageResource(cardType)
    case 'bigFoot':
      return getBigFootCardImageResource(cardType)
    case 'fourColor':
      return getFourColorCardImageResource(cardType)
    case 'fullColor':
      return getFullColorCardImageResource(cardType)
    case 'tabIcons':
      return getTabIconsCardImageResource(cardType)
    default:
      return null
  }
}

const CardsMap = {}

export const getPokerDeckCardImage = (deckType: DeckType = 'classic', cardType: CardType = 'CB') => {
  if (!CardsMap[`deckType-${deckType}-cardType-${cardType}`]) {
    CardsMap[`deckType-${deckType}-cardType-${cardType}`] = getCardImageResource(deckType, cardType)
  }
  return CardsMap[`deckType-${deckType}-cardType-${cardType}`]
}

export const getOFCDeckCardImage = (deckType: DeckType = 'classic', cardType: CardType = 'CB') => {
  if (cardType === 'CB') {
    deckType = 'fullColor'
  }
  if (!CardsMap[`deckType-${deckType}-cardType-${cardType}`]) {
    CardsMap[`deckType-${deckType}-cardType-${cardType}`] = getCardImageResource(deckType, cardType)
  }
  return CardsMap[`deckType-${deckType}-cardType-${cardType}`]
}

const getClassicCardFanImageResource = (cardFanType: CardFanType) => {
  switch (cardFanType) {
    case 2:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-1/fan-2.webp`)
    case 3:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-1/fan-3.webp`)
    case 4:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-1/fan-4.webp`)
    case 5:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-1/fan-5.webp`)
    case 6:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-1/fan-6.webp`)
    default:
      return null
  }
}

const getBigFootCardFanImageResource = (cardFanType: CardFanType) => {
  switch (cardFanType) {
    case 2:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-2/fan-2.webp`)
    case 3:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-2/fan-3.webp`)
    case 4:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-2/fan-4.webp`)
    case 5:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-2/fan-5.webp`)
    case 6:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-2/fan-6.webp`)
    default:
      return null
  }
}

const getFourColorCardFanImageResource = (cardFanType: CardFanType) => {
  switch (cardFanType) {
    case 2:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-3/fan-2.webp`)
    case 3:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-3/fan-3.webp`)
    case 4:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-3/fan-4.webp`)
    case 5:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-3/fan-5.webp`)
    case 6:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-3/fan-6.webp`)
    default:
      return null
  }
}

const getFullColorCardFanImageResource = (cardFanType: CardFanType) => {
  switch (cardFanType) {
    case 2:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-4/fan-2.webp`)
    case 3:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-4/fan-3.webp`)
    case 4:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-4/fan-4.webp`)
    case 5:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-4/fan-5.webp`)
    case 6:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/fan/deck-4/fan-6.webp`)
    default:
      return null
  }
}

const getTabIconsCardFanImageResource = getClassicCardFanImageResource

const getCardFanImageResource = (deckType: DeckType, cardFanType: CardFanType) => {
  switch (deckType) {
    case 'classic':
      return getClassicCardFanImageResource(cardFanType)
    case 'bigFoot':
      return getBigFootCardFanImageResource(cardFanType)
    case 'fourColor':
      return getFourColorCardFanImageResource(cardFanType)
    case 'fullColor':
      return getFullColorCardFanImageResource(cardFanType)
    case 'tabIcons':
      return getTabIconsCardFanImageResource(cardFanType)
    default:
      return null
  }
}

const CardFansMap = {}

export const getPokerDeckCardFanImage = (deckType: DeckType = 'classic', cardFanType: CardFanType = 2) => {
  if (!CardFansMap[`deckType-${deckType}-cardFanType-${cardFanType}`]) {
    CardFansMap[`deckType-${deckType}-cardFanType-${cardFanType}`] = getCardFanImageResource(deckType, cardFanType)
  }
  return CardFansMap[`deckType-${deckType}-cardFanType-${cardFanType}`]
}
