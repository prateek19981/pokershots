import React from 'react'
import { Text, View } from 'react-native'
import Icon from 'react-native-vector-icons/MaterialIcons'
import { styles } from './preflop-comparision-card.styles'
import { getImage } from '@poker-shots/assets'
import { CustomImage } from '../custom-image'
import { IComparisonColumn, IPreflopComparisionCardProps } from './preflop-comparision.props'
import { PREFLOP_COMPARISON_TABLE_COLUMNS } from '../../screens/preflop-range/preflop-range.constants'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { colors } from '@poker-shots/theme'
import { LoadProgress } from '../load-progress'

const PreflopComparisionCard = (props: IPreflopComparisionCardProps) => {

  const { comparisonData, onMoreDetailsClick } = props

  const showLoader = !comparisonData

  if (showLoader) {
    return <LoadProgress />
  }

  const { userCards = {}, top10PlayersCards = {} } = comparisonData || {}

  const renderComparisonData = (column: IComparisonColumn, index: number) => {

    const isLastItem = index === PREFLOP_COMPARISON_TABLE_COLUMNS.length - 1
    const isMoney = column.key === 'amount'
    const playerData = isMoney ? `₹ ${userCards?.[column.key]}` : userCards?.[column.key]
    const top10Data = isMoney ? `₹ ${top10PlayersCards?.[column.key]}` : top10PlayersCards?.[column.key]

    return (<>
      <View style={styles.ComparisonDataItem} key={column.key}>
        <Text style={styles.ComparisonDataItemText}>{playerData}</Text>
        <Text style={styles.ComparisonDataItemTitle}>{column.title}</Text>
        <Text style={styles.ComparisonDataItemTextRight}>{top10Data}</Text>
      </View>
      {!isLastItem && <View style={styles.ComparisonDataItemSeparator}>
        <View style={styles.ComparisonDataItemSeparatorLineRed} />
        <View style={styles.ComparisonDataItemSeparatorLineBlue} />
      </View>}
    </>
    )}

  return (
    <View style={styles.Container}>
      <View style={styles.ComparisonHeader}>
        <View style={styles.ComparisonHeaderLeft}>
          <Text style={styles.headerText}>Player</Text>
          <View style={styles.youTag}><Text>You</Text></View>
        </View>
        <CustomImage
          source={getImage('skillCardVersusIconLight')}
          style={styles.VersusImage}
        />
        <Text style={styles.headerText}>Top 10 Players</Text>
      </View>
      <View style={styles.ComparisonData}>
        {
          PREFLOP_COMPARISON_TABLE_COLUMNS.map(renderComparisonData)
        }
      </View>
      <CustomTouchableOpacity style={styles.ComparisonFooter} onPress={onMoreDetailsClick}>
        <Text style={styles.ComparisonFooterText}>More Details</Text>
        <Icon
          name="keyboard-arrow-down"
          size={20}
          color={colors.palette.black00}
          style={styles.ComparisonFooterIcon}
        />
      </CustomTouchableOpacity>
    </View>
  )}

export default React.memo(PreflopComparisionCard)