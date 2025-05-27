import React from 'react'
import { Text } from 'react-native'
import { HomeDetailCard } from '../..'
import { colors } from '@poker-shots/theme'
import { webStyles } from './opponents-overview.module.styles'
import { kConverter } from '../../../screens/pokershot-home/cash-section'
import { getIsWeb } from '@poker-shots/utils'

interface OpponentsOverviewProps {
  info: any
  listTitle: string
  opponentCount: number
}

export const OpponentsOverview = (props: OpponentsOverviewProps) => {
  const { info = {}, listTitle = '', opponentCount = 0 } = props
  const isWeb = getIsWeb()
  const winningAmount = info?.winningAmount
  const numberOfHands = info?.numberOfHands

  const OPPONENTS_OVERVIEW = [
    {
      title: 'Number Of Hands',
      value: parseInt(numberOfHands) === 0 ? '-' : numberOfHands,
      backgroundColor: colors.palette.purpleAFF,
      customInfoBoxContainerStyle: webStyles.CustomInfoBoxContainerStyle,
      customInfoBoxTitleStyle: webStyles.CustomInfoBoxTitleStyle,
      customInfoBoxValueStyle: webStyles.CustomInfoBoxValueStyle,
      height: 96
    },
    {
      title: 'Winning Amount',
      value: parseInt(winningAmount) === 0 ? '-' : winningAmount,
      backgroundColor: colors.palette.green9B0,
      customInfoBoxContainerStyle: webStyles.CustomInfoBoxContainerStyle,
      customInfoBoxTitleStyle: webStyles.CustomInfoBoxTitleStyle,
      customInfoBoxValueStyle: webStyles.CustomInfoBoxValueStyle,
      height: 96
    },
    {
      title: 'Winning / Losing Hands',
      value: info?.winningAndLosingHands,
      backgroundColor: colors.palette.yellowFAF,
      customInfoBoxContainerStyle: webStyles.CustomInfoBoxContainerStyle,
      customInfoBoxTitleStyle: webStyles.CustomInfoBoxTitleStyle,
      customInfoBoxValueStyle: webStyles.CustomInfoBoxValueStyle,
      height: 96
    },
    {
      title: 'Win Rate',
      value: `${info?.winRate}BB`,
      backgroundColor: colors.palette.redFFC,
      customInfoBoxContainerStyle: webStyles.CustomInfoBoxContainerStyle,
      customInfoBoxTitleStyle: webStyles.CustomInfoBoxTitleStyle,
      customInfoBoxValueStyle: webStyles.CustomInfoBoxValueStyle,
      height: 96
    }
  ]

  return (
    <>
      <HomeDetailCard
        showBanner={false}
        shadow={false}
        infoBoxes={OPPONENTS_OVERVIEW}
        showHomeDetailsContainer={false}
        showTimePlayed={false}
        customHomeDetailCardStyle={webStyles.Padding}
        isWeb={isWeb}
        shouldShowInfoIcon={false}
      />
      {opponentCount ? <Text style={webStyles.Title}>{listTitle}</Text> : null}
    </>
  )
}
