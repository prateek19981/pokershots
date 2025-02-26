import React from 'react'
import { Text } from 'react-native'
import { styles } from './opponents-overview.styles'
import { HomeDetailCard } from '../..'
import { colors } from '@poker-shots/theme'
import {webStyles} from './opponents-overview.module.styles'
import { kConverter } from '../../../screens/pokershot-home/cash-section'
import { Device } from '@poker-shots/utils'

interface OpponentsOverviewProps {
  info: any
  listTitle: string
  opponentCount: number
  isWeb?: boolean
}

export const OpponentsOverview = (props: OpponentsOverviewProps) => {
  const { info = {}, listTitle = 'Your Opponents (10)', opponentCount = 0, isWeb} = props

  const OPPONENTS_OVERVIEW = [
    {
      title: 'Number Of Hands',
      value: info?.numberOfHands,
      backgroundColor: colors.palette.purpleAFF,
      customInfoBoxContainerStyle: isWeb ? webStyles.CustomInfoBoxContainerStyle : styles.CustomInfoBoxContainerStyle,
      customInfoBoxTitleStyle: isWeb ? webStyles.CustomInfoBoxTitleStyle : styles.CustomInfoBoxTitleStyle,
      customInfoBoxValueStyle: isWeb ? webStyles.CustomInfoBoxValueStyle : styles.CustomInfoBoxValueStyle,
      height: isWeb ? 96 : 68
    },
    {
      title: 'Winning Amount',
      value: `${info?.winningAmount > 0 ? '' : '-'}${kConverter(Math.abs(parseInt(info?.winningAmount)))}`,
      backgroundColor: colors.palette.green9B0,
      customInfoBoxContainerStyle: isWeb ? webStyles.CustomInfoBoxContainerStyle : styles.CustomInfoBoxContainerStyle,
      customInfoBoxTitleStyle: isWeb ? webStyles.CustomInfoBoxTitleStyle : styles.CustomInfoBoxTitleStyle,
      customInfoBoxValueStyle: isWeb ? webStyles.CustomInfoBoxValueStyle : styles.CustomInfoBoxValueStyle,
      height: isWeb ? 96 : 68
    },
    {
      title: 'Winning & Losing Hands',
      value: info?.winningAndLosingHands,
      backgroundColor: colors.palette.yellowFAF,
      customInfoBoxContainerStyle: isWeb ? webStyles.CustomInfoBoxContainerStyle : styles.CustomInfoBoxContainerStyle,
      customInfoBoxTitleStyle: isWeb ? webStyles.CustomInfoBoxTitleStyle : styles.CustomInfoBoxTitleStyle,
      customInfoBoxValueStyle: isWeb ? webStyles.CustomInfoBoxValueStyle : styles.CustomInfoBoxValueStyle,
      height: isWeb ? 96 : 68
    },
    {
      title: 'Win Rate',
      value: `${info?.winRate}%`,
      backgroundColor: colors.palette.redFFC,
      customInfoBoxContainerStyle: isWeb ? webStyles.CustomInfoBoxContainerStyle : styles.CustomInfoBoxContainerStyle,
      customInfoBoxTitleStyle: isWeb ? webStyles.CustomInfoBoxTitleStyle : styles.CustomInfoBoxTitleStyle,
      customInfoBoxValueStyle: isWeb ? webStyles.CustomInfoBoxValueStyle : styles.CustomInfoBoxValueStyle,
      height: isWeb ? 96 : 68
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
        customHomeDetailCardStyle={styles.Padding}
        isWeb={isWeb}
      />
      {opponentCount ? <Text style={styles.Title}>{listTitle}</Text> : 0}
    </>
  )
}
