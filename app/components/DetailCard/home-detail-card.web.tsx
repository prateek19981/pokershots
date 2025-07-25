import React, { ReactElement, useMemo } from 'react'
import { Text, TouchableWithoutFeedback, View } from 'react-native'
import { makeStyles } from './home-detail-card.style'
import { CustomInfoBox } from '../CustomInfoBox'
import { SVGS } from '@poker-shots/assets'
import { IHomeDetailCardProps } from './home-detail-card.prop'

export const HomeDetailCard: React.FC<IHomeDetailCardProps> = ({
  timePlayed = {
    hours: 0,
    minutes: 0,
    days: 0
  },
  infoBoxes,
  onPress,
  showTimePlayed = true,
  shadow = true,
  showHomeDetailsContainer = true,
  customHomeDetailCardStyle,
  isWeb,
  isTournament,
  shouldShowInfoIcon
}) => {
  const styles = makeStyles(shadow)
  const TimePlayedComponent = useMemo(() => {
    const components: ReactElement[] = []
    if (timePlayed.days) {
      components.push(<Text style={styles.TimePlayed}> {timePlayed.days}</Text>)
      components.push(<Text style={styles.TimePlayedSufix}>d</Text>)
    }
    if (timePlayed.hours) {
      components.push(<Text style={styles.TimePlayed}> {timePlayed.hours}</Text>)
      components.push(<Text style={styles.TimePlayedSufix}>h</Text>)
    }
    if (timePlayed.minutes) {
      components.push(<Text style={styles.TimePlayed}> {timePlayed.minutes}</Text>)
      components.push(<Text style={styles.TimePlayedSufix}>m</Text>)
    }

    const isComponentsAvailable = components.length

    const renderEmptyTimeComponent = () => (
      <View>
        <Text style={styles.TimePlayed}>0</Text>
        <Text style={styles.TimePlayedSufix}>m</Text>
      </View>
    )
    return (
      <View style={styles.TimePlayedContainer}>
        {isComponentsAvailable ? components.map((component, index) => <View key={index}>{component}</View>) : renderEmptyTimeComponent()}
      </View>
    )
  }, [timePlayed])

  if (isWeb) {
    return <CustomInfoBox infoBoxes={infoBoxes} shouldShowInfoIcon={shouldShowInfoIcon} />
  }

  return (
    <TouchableWithoutFeedback onPress={onPress}>
      <View
        style={[styles.detailsContainer, !showHomeDetailsContainer && styles.containerWithoutStyles, customHomeDetailCardStyle]}
        id="web"
      >
        {showTimePlayed && (
          <>
            <View style={styles.detailCardHeader}>
              <Text style={styles.detailCardHeaderTitle}>Time Played</Text>
              <SVGS.HeaderBackIcon height={20} width={20} style={styles.backIcon} />
            </View>
            <View style={styles.detailCardHeader}>{TimePlayedComponent}</View>
          </>
        )}
        <CustomInfoBox
          infoBoxes={infoBoxes}
          customInfoBoxesContainerStyle={styles.customInfoBoxesContainerStyle}
          isTournament={isTournament}
          shouldShowInfoIcon={shouldShowInfoIcon}
          toolTipContainerStyle={styles.toolTipContainerStyle}
        />
      </View>
    </TouchableWithoutFeedback>
  )
}
