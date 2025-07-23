import { StyleProp, TextStyle } from 'react-native'
import { colors } from '@poker-shots/theme'
import { LAST_CARD_BANNER, kConverter } from './cash-section/cash-section-props'
import type { TournamentData } from './cash-section/cash-section-props'
import { PlayerData } from '@poker-shots/types'
import { COMPONENTS } from './constants'

export type Section = {
  type: string
  label: string
}

export enum TOURNAMENT_INFO_BOX {
  NO_OF_TOURNAMENT = 'No. of Tournaments',
  TOURNAMENTS_WON = 'Tournaments Won',
  TOTAL_CASHES = 'Total Cashes',
  ITM = 'ITM(%)',
  ROI = 'ROI(%)',
  FT_FINISH = 'FT Finish(%)'
}

export interface TournamentOverviewResponse {
  total_tournament_played: number | null
  tournament_won: number | null
  total_cashes: string
  itm_percentage: number | null
  ft_finish_percentage: number | null
  roi_percentage: number | null
}

export const getTournamentInfoOverviewBoxDataCurrent = ({
  data,
  customInfoBoxTitleStyle,
  customInfoBoxValueStyle
}: {
  data: TournamentData
  customInfoBoxTitleStyle?: StyleProp<TextStyle>
  customInfoBoxValueStyle?: StyleProp<TextStyle>
}) => {
  const visibleBanners = (data?.bannerVisible && Object.keys(data?.bannerVisible).filter((key) => data?.bannerVisible[key])) || []
  return [
    [
      {
        type: COMPONENTS.INFO_BOX,
        title: TOURNAMENT_INFO_BOX.NO_OF_TOURNAMENT,
        value: data?.total_tournament_played,
        backgroundColor: colors.palette.purpleAFF,
        width: '100%',
        height: '45%',
        customInfoBoxTitleStyle,
        customInfoBoxValueStyle,
        toolTipKey: 'no_of_tournaments',
        toolTipContainerStyle: { width: 220, maxHeight: 147, left: 408 }
      },
      {
        type: COMPONENTS.INFO_BOX,
        title: TOURNAMENT_INFO_BOX.TOURNAMENTS_WON,
        value: data?.tournament_won,
        backgroundColor: colors.palette.green9B0,
        width: '100%',
        height: '45%',
        customInfoBoxTitleStyle,
        customInfoBoxValueStyle,
        toolTipKey: 'tournament_won',
        toolTipContainerStyle: { width: 220, maxHeight: 147, left: 405 }
      }
    ],
    [
      {
        type: COMPONENTS.INFO_BOX,
        title: TOURNAMENT_INFO_BOX.TOTAL_CASHES,
        value: parseInt(data?.total_cashes) === 0 ? '-' : data?.total_cashes,
        backgroundColor: colors.palette.yellowFAF,
        width: '100%',
        height: '45%',
        customInfoBoxTitleStyle,
        customInfoBoxValueStyle,
        toolTipKey: 'total_cashes',
        toolTipContainerStyle: { width: 220, maxHeight: 147, left: 570 }
      },
      {
        type: COMPONENTS.INFO_BOX,
        title: TOURNAMENT_INFO_BOX.ITM,
        value: data?.itm_percentage,
        backgroundColor: colors.palette.redFFC,
        width: '100%',
        height: '45%',
        customInfoBoxTitleStyle,
        customInfoBoxValueStyle,
        toolTipKey: 'itm',
        toolTipContainerStyle: { width: 220, maxHeight: 147, left: 540 }
      }
    ],
    [
      {
        type: COMPONENTS.INFO_BOX,
        title: TOURNAMENT_INFO_BOX.ROI,
        value: data?.roi_percentage,
        backgroundColor: colors.palette.pink4F5,
        width: '100%',
        height: '45%',
        customInfoBoxTitleStyle,
        customInfoBoxValueStyle,
        toolTipKey: 'roi',
        toolTipContainerStyle: { width: 220, maxHeight: 147, left: 740 }
      },
      {
        type: COMPONENTS.INFO_BOX,
        title: TOURNAMENT_INFO_BOX.FT_FINISH,
        value: data?.ft_finish_percentage,
        backgroundColor: colors.palette.purple6FF,
        width: '100%',
        height: '45%',
        customInfoBoxTitleStyle,
        customInfoBoxValueStyle,
        toolTipKey: 'ft_finish',
        toolTipContainerStyle: { width: 220, maxHeight: 147, left: 770 }
      }
    ],
    [
      {
        type: COMPONENTS.BANNER,
        height: '100%',
        customBannerContainerHeight: '100%',
        customBannerContent: { paddingHorizontal: 16, paddingVertical: 3 },
        visibleBanners
      }
    ]
  ]
}

export const getTournamentInfoOverviewBoxDataLast = ({
  data,
  customInfoBoxTitleStyle,
  customInfoBoxValueStyle
}: {
  data: TournamentData
  customInfoBoxTitleStyle?: StyleProp<TextStyle>
  customInfoBoxValueStyle?: StyleProp<TextStyle>
}) => {
  const visibleBanners = (data?.bannerVisible && Object.keys(data?.bannerVisible).filter((key) => data?.bannerVisible[key])) || []
  return [
    [
      {
        type: COMPONENTS.INFO_BOX,
        title: TOURNAMENT_INFO_BOX.NO_OF_TOURNAMENT,
        value: data?.total_tournament_played,
        backgroundColor: colors.palette.purpleAFF,
        width: '100%',
        height: '45%',
        customInfoBoxTitleStyle,
        customInfoBoxValueStyle,
        toolTipKey: 'no_of_tournaments',
        toolTipContainerStyle: { width: 220, maxHeight: 147, left: 408 }
      },
      {
        type: COMPONENTS.INFO_BOX,
        title: TOURNAMENT_INFO_BOX.TOURNAMENTS_WON,
        value: data?.tournament_won,
        backgroundColor: colors.palette.green9B0,
        width: '100%',
        height: '45%',
        customInfoBoxTitleStyle,
        customInfoBoxValueStyle,
        toolTipKey: 'tournament_won',
        toolTipContainerStyle: { width: 220, maxHeight: 147, left: 405 }
      }
    ],
    [
      {
        type: COMPONENTS.INFO_BOX,
        title: TOURNAMENT_INFO_BOX.TOTAL_CASHES,
        value: parseInt(data?.total_cashes) === 0 ? '-' : data?.total_cashes,
        backgroundColor: colors.palette.yellowFAF,
        width: '100%',
        height: '45%',
        customInfoBoxTitleStyle,
        customInfoBoxValueStyle,
        toolTipKey: 'total_cashes',
        toolTipContainerStyle: { width: 220, maxHeight: 147, left: 630 }
      },
      {
        type: COMPONENTS.INFO_BOX,
        title: TOURNAMENT_INFO_BOX.ITM,
        value: data?.itm_percentage,
        backgroundColor: colors.palette.redFFC,
        width: '100%',
        height: '45%',
        customInfoBoxTitleStyle,
        customInfoBoxValueStyle,
        toolTipKey: 'itm',
        toolTipContainerStyle: { width: 220, maxHeight: 147, left: 595 }
      }
    ],
    [
      {
        type: COMPONENTS.INFO_BOX,
        title: TOURNAMENT_INFO_BOX.ROI,
        value: data?.roi_percentage,
        backgroundColor: colors.palette.pink4F5,
        width: '100%',
        height: '45%',
        customInfoBoxTitleStyle,
        customInfoBoxValueStyle,
        toolTipKey: 'roi',
        toolTipContainerStyle: { width: 220, maxHeight: 147, left: 860 }
      },
      {
        type: COMPONENTS.INFO_BOX,
        title: TOURNAMENT_INFO_BOX.FT_FINISH,
        value: data?.ft_finish_percentage,
        backgroundColor: colors.palette.purple6FF,
        width: '100%',
        height: '45%',
        customInfoBoxTitleStyle,
        customInfoBoxValueStyle,
        toolTipKey: 'ft_finish',
        toolTipContainerStyle: { width: 220, maxHeight: 147, left: 900 }
      }
    ],
    [
      {
        type: COMPONENTS.BANNER,
        height: '100%',
        customBannerContainerHeight: '100%',
        customBannerContent: { paddingHorizontal: 16, paddingVertical: 3 },
        visibleBanners
      }
    ]
  ]
}

export const getTournamentInfoBoxData = (
  data: TournamentData | undefined,
  width?: number,
  height?: number,
  customInfoBoxTitleStyle?: StyleProp<TextStyle>,
  customInfoBoxValueStyle?: StyleProp<TextStyle>
) => [
  {
    title: TOURNAMENT_INFO_BOX.NO_OF_TOURNAMENT,
    value: data?.total_tournament_played,
    backgroundColor: colors.palette.purpleAFF,
    width,
    height,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle,
    toolTipKey: 'no_of_tournaments',
    toolTipContainerStyle: { width: 220, maxHeight: 147, left: 350 }
  },
  {
    title: TOURNAMENT_INFO_BOX.TOURNAMENTS_WON,
    value: data?.tournament_won,
    backgroundColor: colors.palette.green9B0,
    width,
    height,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle,
    toolTipKey: 'tournament_won',
    toolTipContainerStyle: { width: 220, maxHeight: 147, left: 625 }
  },
  {
    title: TOURNAMENT_INFO_BOX.TOTAL_CASHES,
    value: parseInt(data?.total_cashes) === 0 ? '-' : data?.total_cashes,
    backgroundColor: colors.palette.yellowFAF,
    width,
    height,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle,
    toolTipKey: 'total_cashes',
    toolTipContainerStyle: { width: 220, maxHeight: 147, left: 875 }
  },
  {
    title: TOURNAMENT_INFO_BOX.ITM,
    value: data?.itm_percentage,
    backgroundColor: colors.palette.redFFC,
    width,
    height,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle,
    toolTipKey: 'itm',
    toolTipContainerStyle: { width: 220, maxHeight: 147, left: 290 }
  },
  {
    title: TOURNAMENT_INFO_BOX.ROI,
    value: data?.roi_percentage,
    backgroundColor: colors.palette.pink4F5,
    width,
    height,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle,
    toolTipKey: 'roi',
    toolTipContainerStyle: { width: 220, maxHeight: 147, left: 570 }
  },
  {
    title: TOURNAMENT_INFO_BOX.FT_FINISH,
    value: data?.ft_finish_percentage,
    backgroundColor: colors.palette.purple6FF,
    width,
    height,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle,
    toolTipKey: 'ft_finish',
    toolTipContainerStyle: { width: 220, maxHeight: 147, left: 880 }
  }
]

export enum CASH_INFO_BOX {
  SESSIONS_PLAYED = 'Sessions Played',
  TOP_HAND = 'Top Hand',
  HANDS_PLAYED = 'Hands Played',
  WIN_RATE = 'Win Rate'
}

function addPlusSign(value: number, profitLoss: number) {
  return profitLoss > 0 ? `+${value}` : profitLoss
}
export const getCashInfoOverviewBoxDataCurrent = ({
  data,
  customInfoBoxTitleStyle,
  customInfoBoxValueStyle,
  customInfoBoxContainerStyle
}) => {
  const visibleBanners = (data?.bannerVisible && Object.keys(data?.bannerVisible).filter((key) => data?.bannerVisible[key])) || []
  const sessionCard = [
    {
      type: COMPONENTS.INFO_BOX,
      title: CASH_INFO_BOX.SESSIONS_PLAYED,
      value: data?.sessionCount,
      width: '100%',
      height: '100%',
      backgroundColor: colors.palette.purpleAFF,
      customInfoBoxTitleStyle,
      customInfoBoxValueStyle,
      customInfoBoxContainerStyle,
      isDecorator: false,
      decoratorStyle: { width: 40, height: 20, position: 'relative', top: 145 },
      isDecorator2: true,
      toolTipKey: 'session_played',
      toolTipContainerStyle: { width: 220, maxHeight: 147, left: 388 }
    }
  ]
  const middleCards = [
    {
      type: COMPONENTS.INFO_BOX,
      title: CASH_INFO_BOX.TOP_HAND,
      value: data?.topHand?.player_cards,
      width: '100%',
      height: '45%',
      chipContent: addPlusSign(kConverter(data?.topHand?.profit_loss), data?.topHand?.profit_loss),
      isTopHand: true,
      backgroundColor: colors.palette.green9B0,
      customInfoBoxTitleStyle,
      customInfoBoxValueStyle,
      customInfoBoxContainerStyle,
      toolTipKey: 'top_hand',
      toolTipContainerStyle: { width: 220, maxHeight: 147, left: 610 }
    },
    {
      type: COMPONENTS.INFO_BOX,
      title: CASH_INFO_BOX.HANDS_PLAYED,
      value: data?.totalHands === '0' ? '-' : `${data?.totalHands}`,
      width: '100%',
      height: '45%',
      // isDecorator: data?.totalHands === '0' ? false : true,
      isDecorator: false,
      backgroundColor: colors.palette.yellowFAF,
      customInfoBoxTitleStyle,
      customInfoBoxValueStyle,
      customInfoBoxContainerStyle,
      toolTipKey: 'hands_played',
      toolTipContainerStyle: { width: 220, maxHeight: 147, left: 643 }
    }
  ]
  const rightCardSectionWithSupremeHand = [
    {
      type: COMPONENTS.BANNER,
      height: '45%',
      showBanner: true,
      visibleBanners
    },
    {
      type: COMPONENTS.INFO_BOX,
      title: CASH_INFO_BOX.WIN_RATE,
      value: typeof data?.winRate === 'number' && data?.winRate !== 0 ? `${Math.round(data?.winRate)} BB` : '-',
      width: '100%',
      height: '45%',
      backgroundColor: colors.palette.redFFC,
      customInfoBoxTitleStyle,
      customInfoBoxValueStyle,
      customInfoBoxContainerStyle,
      toolTipKey: 'win_rate',
      toolTipContainerStyle: { width: 220, maxHeight: 147, left: 880 }
    }
  ]
  const rightCardSectionWithoutSupremeHand = [
    {
      type: COMPONENTS.INFO_BOX,
      title: CASH_INFO_BOX.WIN_RATE,
      value: typeof data?.winRate === 'number' && data?.winRate !== 0 ? `${Math.round(data?.winRate)} BB` : '-',
      width: '100%',
      height: '100%',
      backgroundColor: colors.palette.redFFC,
      customInfoBoxTitleStyle,
      customInfoBoxValueStyle,
      customInfoBoxContainerStyle,
      toolTipKey: 'win_rate',
      toolTipContainerStyle: { width: 220, maxHeight: 147, left: 880 }
    }
  ]

  const basicCards = [sessionCard, middleCards]
  return visibleBanners?.length > 0 ? [...basicCards, rightCardSectionWithSupremeHand] : [...basicCards, rightCardSectionWithoutSupremeHand]
}

export const getCashInfoOverviewBoxDataLast = ({
  data,
  customInfoBoxTitleStyle,
  customInfoBoxValueStyle,
  customInfoBoxContainerStyle,
  customBannerTitleStyle,
  customBannerSubTitleStyle,
  customBannerImageStyle
}) => {
  const visibleBanners = (data?.bannerVisible && Object.keys(data?.bannerVisible).filter((key) => data?.bannerVisible[key])) || []

  const supremeCard = [
    {
      type: COMPONENTS.INFO_BOX,
      title: CASH_INFO_BOX.SESSIONS_PLAYED,
      value: data?.sessionCount,
      width: '100%',
      height: '100%',
      backgroundColor: colors.palette.purpleAFF,
      customInfoBoxTitleStyle,
      customInfoBoxValueStyle,
      customInfoBoxContainerStyle,
      isDecorator2: true,
      toolTipKey: 'session_played',
      toolTipContainerStyle: { width: 220, maxHeight: 420, left: 385 }
    }
  ]
  const middleCardsWithMegaSplash = [
    {
      type: COMPONENTS.INFO_BOX,
      title: CASH_INFO_BOX.TOP_HAND,
      value: data?.topHand?.player_cards,
      width: '100%',
      height: '45%',
      chipContent: addPlusSign(kConverter(data?.topHand?.profit_loss), data?.topHand?.profit_loss),
      isTopHand: true,
      backgroundColor: colors.palette.green9B0,
      customInfoBoxTitleStyle,
      customInfoBoxValueStyle,
      customInfoBoxContainerStyle,
      toolTipKey: 'top_hand',
      toolTipContainerStyle: { width: 220, maxHeight: 147, left: 615 }
    },
    {
      type: COMPONENTS.INFO_BOX,
      title: CASH_INFO_BOX.HANDS_PLAYED,
      value: data?.totalHands === '0' ? '-' : `${data?.totalHands}`,
      width: '100%',
      height: '45%',
      // isDecorator: data?.totalHands === '0' ? false : true,
      isDecorator: false,
      backgroundColor: colors.palette.yellowFAF,
      customInfoBoxTitleStyle,
      customInfoBoxValueStyle,
      customInfoBoxContainerStyle,
      toolTipKey: 'hands_played',
      toolTipContainerStyle: { width: 220, maxHeight: 147, left: 640 }
    }
  ]
  const middleCardsWithoutMegaSplash = [
    {
      type: COMPONENTS.INFO_BOX,
      title: CASH_INFO_BOX.TOP_HAND,
      value: data?.topHand?.player_cards,
      width: '100%',
      height: '100%',
      chipContent: addPlusSign(kConverter(data?.topHand?.profit_loss), data?.topHand?.profit_loss),
      isTopHand: true,
      backgroundColor: colors.palette.green9B0,
      customInfoBoxTitleStyle,
      customInfoBoxValueStyle,
      customInfoBoxContainerStyle,
      toolTipKey: 'top_hand',
      toolTipContainerStyle: { width: 220, maxHeight: 147, left: 610 }
    }
  ]

  const rightCardSectionWithMegaSplash = [
    {
      type: COMPONENTS.BANNER,
      bannertitle: LAST_CARD_BANNER.title,
      bannerSubTitle: LAST_CARD_BANNER.subTitle,
      bannerImage: LAST_CARD_BANNER.image,
      showCheckoutButtonInBanner: false,
      customBannerTitleStyle,
      customBannerSubTitleStyle,
      customBannerImageStyle,
      height: '45%',
      showBanner: true
    },
    {
      type: COMPONENTS.INFO_BOX,
      title: CASH_INFO_BOX.WIN_RATE,
      value: typeof data?.winRate === 'number' && data?.winRate !== 0 ? `${Math.round(data?.winRate)} BB` : '-',
      width: '100%',
      height: '45%',
      backgroundColor: colors.palette.redFFC,
      customInfoBoxTitleStyle,
      customInfoBoxValueStyle,
      customInfoBoxContainerStyle,
      toolTipKey: 'win_rate',
      toolTipContainerStyle: { width: 220, maxHeight: 147, left: 880 }
    }
  ]

  const rightCardSectionWithoutMegaSplash = [
    {
      type: COMPONENTS.INFO_BOX,
      title: CASH_INFO_BOX.WIN_RATE,
      value: typeof data?.winRate === 'number' && data?.winRate !== 0 ? `${Math.round(data?.winRate)} BB` : '-',
      width: '100%',
      height: '45%',
      backgroundColor: colors.palette.redFFC,
      customInfoBoxTitleStyle,
      customInfoBoxValueStyle,
      customInfoBoxContainerStyle,
      toolTipKey: 'win_rate',
      toolTipContainerStyle: { width: 220, maxHeight: 147, left: 880 }
    },
    {
      type: COMPONENTS.INFO_BOX,
      title: CASH_INFO_BOX.HANDS_PLAYED,
      value: data?.totalHands === '0' ? '-' : `${data?.totalHands}`,
      width: '100%',
      height: '45%',
      // isDecorator: data?.totalHands === '0' ? false : true,
      isDecorator: false,
      backgroundColor: colors.palette.yellowFAF,
      customInfoBoxTitleStyle,
      customInfoBoxValueStyle,
      customInfoBoxContainerStyle,
      toolTipKey: 'hands_played',
      toolTipContainerStyle: { width: 220, maxHeight: 147, left: 910 }
    }
  ]

  return visibleBanners?.length > 0
    ? [supremeCard, middleCardsWithMegaSplash, rightCardSectionWithMegaSplash]
    : [supremeCard, middleCardsWithoutMegaSplash, rightCardSectionWithoutMegaSplash]
}

export const getCashInfoBoxData = (
  data: PlayerData | undefined,
  customInfoBoxTitleStyle: number | TextStyle | undefined,
  customInfoBoxValueStyle: number | TextStyle | undefined,
  customInfoBoxContainerStyle: TextStyle | undefined,
  width: number,
  height: number
) => [
  {
    title: CASH_INFO_BOX.SESSIONS_PLAYED,
    value: data?.sessionCount,
    width,
    height,
    backgroundColor: colors.palette.purpleAFF,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle,
    customInfoBoxContainerStyle,
    toolTipKey: 'session_played',
    toolTipContainerStyle: { width: 220, maxHeight: 147, left: 340 }
  },
  {
    title: CASH_INFO_BOX.TOP_HAND,
    value: data?.topHand?.player_cards,
    width,
    height,
    chipContent: addPlusSign(kConverter(data?.topHand?.profit_loss), data?.topHand?.profit_loss),
    isTopHand: true,
    backgroundColor: colors.palette.green9B0,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle,
    customInfoBoxContainerStyle,
    toolTipKey: 'top_hand',
    toolTipContainerStyle: { width: 220, maxHeight: 147, left: 520 }
  },
  {
    title: CASH_INFO_BOX.HANDS_PLAYED,
    value: data?.totalHands === '0' ? '-' : `${data?.totalHands}`,
    width,
    height,
    // isDecorator: data?.totalHands === '0' ? false : true,
    isDecorator: false,
    backgroundColor: colors.palette.yellowFAF,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle,
    customInfoBoxContainerStyle,
    toolTipKey: 'hands_played',
    toolTipContainerStyle: { width: 220, maxHeight: 147, left: 760 }
  },
  {
    title: CASH_INFO_BOX.WIN_RATE,
    value: typeof data?.winRate === 'number' && data?.winRate !== 0 ? `${Math.round(data?.winRate)} BB` : '-',
    width,
    height,
    backgroundColor: colors.palette.redFFC,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle,
    customInfoBoxContainerStyle,
    toolTipKey: 'win_rate',
    toolTipContainerStyle: { width: 220, maxHeight: 147, left: 955 }
  }
]
