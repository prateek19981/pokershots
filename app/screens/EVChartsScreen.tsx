import { SessionListingCard, CustomFlashList } from '@poker-shots/components'
import React from 'react'
import { StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native'
import { Device } from '../utils'
import { colors } from '../theme'

export interface SessionData {
  key?: string
  minigames_type_id: string
  session_start_time: string
  session_end_time: string
  small_blind: number
  big_blind: number
  number_of_hands: number
  total_buyin: string | number
  win_amount: string
  profit_loss_bb: number
}

interface IEvChartsProps {
  sessionCount: number
  sessions: SessionData[]
}

const renderItem = ({ item }: { item: SessionData }): React.ReactElement => <SessionListingCard data={item} />

const renderItemSeperator = (): React.ReactElement => <View style={styles.ItemSeperator} />

const MyCustomHeader = ({ headerTitle }: { headerTitle: number }): React.ReactElement => (
  <View style={styles.HeaderContainer}>
    <Text style={styles.HeaderTitle}>{`Sessions (${headerTitle})`}</Text>
  </View>
)

export const EvChartsScreen: React.FC<IEvChartsProps> = (props) => {
  const { sessionCount, sessions } = props
  return (
    <View style={styles.Container}>
      <View style={styles.ListContainer}>
        <CustomFlashList
          data={sessions}
          renderItem={renderItem}
          estimatedItemSize={150}
          keyExtractor={(_, index) => index.toString()}
          ItemSeparatorComponent={renderItemSeperator}
          containerStyle={styles.ListComponent}
          ListHeaderComponent={<MyCustomHeader headerTitle={sessionCount} />}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    backgroundColor: colors.palette.white
  } as ViewStyle,

  HeaderContainer: {
    alignItems: 'flex-start',
    paddingVertical: Device.verticalScale(15)
  } as ViewStyle,

  HeaderTitle: {
    fontSize: 16,
    fontWeight: '700'
  } as TextStyle,

  ListContainer: {
    height: Device.verticalScale(260),
    paddingBottom: Device.verticalScale(15),
    borderTopWidth: 1,
    borderTopColor: colors.palette.greyE9E
  } as ViewStyle,

  ItemSeperator: {
    height: Device.verticalScale(20)
  } as ViewStyle,

  ListComponent: {
    paddingHorizontal: Device.horizontalScale(10)
  } as ViewStyle
})
