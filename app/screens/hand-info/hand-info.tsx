import React from 'react'
import { View, TouchableOpacity, Text } from 'react-native'
import { styles } from './hand-info.styles'
import { CustomImage, ScreenHeader, TagsDetailsItem } from '@poker-shots/components'
import { HandInfoNavigator } from '../../navigation/hand-info-navigator'
import { Icon } from '@baazi-games/rn-icomoon'
import { Button } from '@rneui/base'
import { colors } from '@poker-shots/theme'
import { getImage } from '@poker-shots/assets'
import { useNavigation } from '@react-navigation/native'
import { ScreensMap } from '../../constants/routes.constants'

const tagsDetails: Array<TagsDetailsItem> = [
  { key: 'tagTopHand', title: 'Top Hand', order: 1, isTagImage: true },
  { key: 'tagSupremeHand', title: 'Supreme Hand', order: 2, isTagImage: true },
  { key: 'tagBestHand', title: 'Best Hand', order: 3, isTagImage: false },
  { key: 'tagBadBeatGiven', title: 'Bad Beat Given', order: 4, isTagImage: false },
  { key: 'tagBadBeatGiven', title: 'Bad Beat Given', order: 5, isTagImage: false }
]

export const HandInfo: React.FC = () => {
  const navigation = useNavigation()
  const ScreenHeaderRightComponent = () => {
    return (
      // TODO: [Chirayu] tags_bookmark issue with designers
      <TouchableOpacity onPress={() => navigation.navigate(ScreensMap.EditDeleteTags.name)}>
        <CustomImage source={getImage('tags_bookmark')} style={{ height: 20, width: 20 }} />
      </TouchableOpacity>
    )
  }

  const handleHandReplay = () => {}
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Hand Info'} rightComponent={<ScreenHeaderRightComponent />} />
      <HandInfoNavigator tagsDetails={tagsDetails} />
      <View style={styles.HandInfoFooter}>
        <TouchableOpacity style={styles.Button}>
          <Text style={styles.AskBaaziTitle}>Ask Baazi</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.Button, styles.ReplayHandButtonContainer]}>
          <Icon name={'play-circle'} size={20} color={colors.palette.white} />
          <Text style={styles.ReplayHandTitle}>Replay Hand</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
