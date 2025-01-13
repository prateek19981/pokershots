import React, { useEffect, useState } from 'react'
import { View, TouchableOpacity, Text, ActivityIndicator } from 'react-native'
import { styles } from './hand-info.styles'
import { CustomImage, LoaderView, ScreenHeader, TagsDetailsItem } from '@poker-shots/components'
import { HandInfoNavigator } from '../../navigation/hand-info-navigator'
import { Icon } from '@baazi-games/rn-icomoon'
import { colors } from '@poker-shots/theme'
import { Api, AppConfig } from '@poker-shots/services'
import { useQuery } from '@tanstack/react-query'
import { HandInfoDetailsResponse } from '../../types/hand-info-details.type'

import { getImage } from '@poker-shots/assets'
import { useNavigation } from '@react-navigation/native'
import { ScreensMap } from '../../constants/routes.constants'
import { CHAT_TYPE } from '../ask-baazi/constants'

interface IHandInfo {
  route: {
    params: {
      handData?: any
    }
  }
}
const tagsDetails: Array<TagsDetailsItem> = [
  { key: 'tagTopHand', title: 'Top Hand', order: 1, isTagImage: true },
  { key: 'tagSupremeHand', title: 'Supreme Hand', order: 2, isTagImage: true },
  { key: 'tagBestHand', title: 'Best Hand', order: 3, isTagImage: false },
  { key: 'tagBadBeatGiven', title: 'Bad Beat Given', order: 4, isTagImage: false },
  { key: 'tagBadBeatGiven', title: 'Bad Beat Given', order: 5, isTagImage: false }
]

export const HandInfo: React.FC<IHandInfo> = ({ route }) => {
  const { handData } = route?.params || {}
  const [replayerData, setReplayerData] = useState({})
  const [fetchingReplayerData, setFetchingReplayerData] = useState(false)

  const fetchHandInfoDetails = async (): Promise<HandInfoDetailsResponse> => {
    const result = await Api.getHandInfoDetails({
      hand_id: handData.handId,
      user_id: AppConfig.userId,
      big_blind: handData.bigBlind
    })
    return result?.msg as HandInfoDetailsResponse
  }

  const fetchHandReplayerData = async () => {
    // const result = await Api.getReplayerInfo({
    //   hand_id: replayerData?.handId,
    //   game_type: 'zoompoker',
    //   session_id: replayerData?.sessionId
    // })
    if (handData?.handId && handData?.sessionId) {
      const result = await Api.getReplayerInfo({
        hand_id: handData.handId || '20762720300',
        game_type: 'zoompoker',
        session_id: handData.sessionId || '40452711736166622129295'
      })

      setReplayerData(result?.msg)
      return result
    }
    // return null
  }

  const { data, isLoading, isError } = useQuery<HandInfoDetailsResponse>({
    queryKey: [`hand-info-details-${handData.handId}`],
    queryFn: fetchHandInfoDetails
  })

  const { data: handReplayerData, error: errorInHandReplayerData } = useQuery({
    queryKey: [`replayer`],
    queryFn: fetchHandReplayerData,
    enabled: fetchingReplayerData
  })

  useEffect(() => {
    if (errorInHandReplayerData) {
      setFetchingReplayerData(false)
      setReplayerData({})
    }
  }, [errorInHandReplayerData])

  useEffect(() => {
    if (Object.keys(replayerData || {}).length) {
      // pass replayerInfo into hand replayer
      navigation.navigate('PokerTableReplayer', { handData: replayerData, isPokerShotsHandHistory: true, gameName: 'ring' })
      setFetchingReplayerData(false)
      setReplayerData({})
    }
  }, [replayerData])

  if (isLoading) {
    return <LoaderView />
  }

  const navigation = useNavigation()
  const ScreenHeaderRightComponent = () => (
    // TODO: [Chirayu] tags_bookmark issue with designers
    <TouchableOpacity onPress={() => navigation.navigate(ScreensMap.EditDeleteTags.name)}>
      <CustomImage source={getImage('tags_bookmark')} style={styles.BookmarkTag} />
    </TouchableOpacity>
  )

  const handleHandReplay = () => {
    setFetchingReplayerData(true)
  }

  const onAskBaaziBtnPress = () => {
    navigation.navigate(ScreensMap.AskBaaziScreen.name, {
      query: {
        data: 'analyse hand',
        intent: 'analyze_hand',
        intentParams: {
          hand_id: handData.handId
        },
        type: CHAT_TYPE.TEXT
      }
    })
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Hand Info'} rightComponent={<ScreenHeaderRightComponent />} />
      <HandInfoNavigator tagsDetails={tagsDetails} handInfoDetails={data?.[0]} />
      <View style={styles.HandInfoFooter}>
        <TouchableOpacity style={styles.Button} onPress={onAskBaaziBtnPress}>
          <Text style={styles.AskBaaziTitle}>Ask Baazi</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.Button, styles.ReplayHandButtonContainer]} onPress={handleHandReplay}>
          {fetchingReplayerData ? (
            <ActivityIndicator size={'small'} />
          ) : (
            <Icon name={'play-circle'} size={20} color={colors.palette.white} />
          )}
          <Text style={styles.ReplayHandTitle}>Replay Hand</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
