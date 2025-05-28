import React, { useCallback, useEffect, useState } from 'react'
import { View, Text, ActivityIndicator } from 'react-native'
import { styles } from './hand-info.styles'
import { CustomTouchableOpacity, HandTaggingModal, LoaderView, ScreenHeader, TagsDetailsItem } from '@poker-shots/components'
import { HandInfoNavigator } from '../../navigation/hand-info-navigator'
import { Icon } from '@baazi-games/rn-icomoon'
import { colors } from '@poker-shots/theme'
import { Api, AppConfig } from '@poker-shots/services'
import { useQuery } from '@tanstack/react-query'
import { HandInfoDetailsResponse } from '../../types/hand-info-details.type'

import { SVGS } from '@poker-shots/assets'
import { useNavigation } from '@react-navigation/native'
import { ScreensMap } from '../../constants/routes.constants'
import { CHAT_TYPE } from '../ask-baazi/constants'
import { TagCreationErrorModal } from '../../components/hand-listing-card/tag-creation-error-modal/tag-creation-error-modal'
import { createGAEvent, GA_EVENT_NAMES } from '../../utils/ga-events'
import { GAME_TYPES } from '../analyse-tagged-hands/analyse-tagged-hands.props'

interface IHandInfo {
  route?: {
    params: {
      handData?: any
      screenName?: string
      selectedGameType?: string
      isTournament?: boolean
    }
  }
  info?: {
    handData?: any
    selectedGameType?: string
    isTournament?: boolean
  }
  screenName?: string
}

export const HandInfo: React.FC<IHandInfo> = (props) => {
  const { route = null, info = null, screenName = '' } = props
  const { handData, selectedGameType, isTournament, isRival, screenNameRef: mobileScreenNameRef } = route?.params || info || {}

  const [replayerData, setReplayerData] = useState({})
  const [fetchingReplayerData, setFetchingReplayerData] = useState(false)
  const [editingTag, setEditingTag] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [isTagCreationErrorModalVisible, setIsTagCreationErrorModalVisible] = useState(false)
  const [activeTab, setActiveTab] = useState('Summary')
  const fetchHandInfoDetails = async (): Promise<HandInfoDetailsResponse> => {
    const result = await Api.getHandInfoDetails({
      hand_id: handData?.handId || handData?.hand_id,
      user_id: AppConfig?.userId,
      big_blind: handData?.bigBlind || handData?.big_blind
    })
    return result?.msg as HandInfoDetailsResponse
  }

  const onUpdateIsEditingTag = () => {
    setEditingTag(false)
  }
  const onUpdateIsTagCreationErrorModalVisible = useCallback((value: boolean) => {
    setIsTagCreationErrorModalVisible(value)
  }, [])

  const fetchHandReplayerData = async () => {
    if ((handData?.handId || handData?.hand_id) && (handData?.sessionId || handData?.session_id)) {
      const result = await Api.getReplayerInfo({
        hand_id: handData?.handId || handData?.hand_id,
        game_type: 'zoompoker',
        session_id: handData?.sessionId || handData?.session_id
      })

      setReplayerData(result?.msg)
      return result
    }
    // return null
  }

  const { data, isLoading, isError } = useQuery<HandInfoDetailsResponse>({
    queryKey: [`hand-info-details-${handData?.handId}`],
    queryFn: fetchHandInfoDetails
  })

  const tagsDetails: Array<TagsDetailsItem> = data?.[0]?.user_tag || []

  const { data: handReplayerData, error: errorInHandReplayerData } = useQuery({
    queryKey: [`replayer-${handData?.handId}-${handData?.sessionId}-${handData?.hand_id}-${handData?.session_id}`],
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
    <CustomTouchableOpacity
      style={styles.BookMarkTagContainer}
      onPress={() => {
        setEditingTag(true)
      }}
    >
      <SVGS.BookMarkIcon />
    </CustomTouchableOpacity>
  )

  const handleHandReplay = () => {
    if (!isTournament) {
      setFetchingReplayerData(true)
    }
  }

  const onAskBaaziBtnPress = () => {
    createGAEvent(GA_EVENT_NAMES.SENSEI_BUTTON_CLICKED, { screenName: screenName || route?.params?.screenName || activeTab })
    navigation.navigate(ScreensMap.AskBaaziScreen.name, {
      query: {
        data: 'analyse hand',
        intent: 'analyze_hand',
        intentParams: {
          initialUrl: '/v2/ask-baazi/stream-request',
          paramsToPass: {
            hand_id: handData?.handId || handData?.hand_id,
            user_id: AppConfig.userId,
            model_type: 'bedrock',
            is_rival_hand: isRival
          }
        },
        selectedGameType,
        type: CHAT_TYPE.TEXT
      }
    })
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Hand Info'} rightComponent={<ScreenHeaderRightComponent />} />
      <HandInfoNavigator
        tagsDetails={tagsDetails}
        handInfoDetails={data?.[0]}
        screenName={screenName || route?.params?.screenName}
        setActiveTab={setActiveTab}
      />
      {/** Footer */}
      <View style={styles.HandInfoFooter}>
        <CustomTouchableOpacity style={styles.Button} onPress={onAskBaaziBtnPress}>
          <SVGS.SenseiIcon />
          <Text style={styles.AskBaaziTitle}>Sensei</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity
          style={[styles.Button, styles.ReplayHandButtonContainer, isTournament && styles.DisabledHandReplayStyle]}
          onPress={handleHandReplay}
        >
          {fetchingReplayerData ? (
            <ActivityIndicator size={'small'} />
          ) : (
            <Icon name={'play-circle'} size={20} color={colors.palette.white} />
          )}
          <Text style={styles.ReplayHandTitle}>Replay Hand</Text>
        </CustomTouchableOpacity>
      </View>
      <HandTaggingModal
        editingTag={editingTag}
        onUpdateIsEditingTag={onUpdateIsEditingTag}
        handId={handData?.handId || handData?.hand_id}
        isTournament={selectedGameType === GAME_TYPES.TOURNAMENT}
        onSaveBookmark={() => {}}
        onUpdateIsTagCreationErrorModalVisible={onUpdateIsTagCreationErrorModalVisible}
        setErrorMessage={setErrorMessage}
      />
      <TagCreationErrorModal
        onUpdateIsTagCreationErrorModalVisible={onUpdateIsTagCreationErrorModalVisible}
        isTagCreationErrorModalVisible={isTagCreationErrorModalVisible}
        selectedGameType={selectedGameType}
        errorMessage={errorMessage}
      />
    </View>
  )
}
