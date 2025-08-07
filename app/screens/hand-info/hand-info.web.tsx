import React, { useCallback, useState } from 'react'
import { ScrollView, Text, View, ViewStyle } from 'react-native'
import { styles } from './hand-info.styles'
import { CustomImage, CustomTouchableOpacity, LoaderView, Tags, TagsDetailsItem } from '@poker-shots/components'
import { Api, AppConfig } from '@poker-shots/services'
import { useQuery } from '@tanstack/react-query'
import { HandInfoDetailsResponse } from '../../types/hand-info-details.type'
import WebHeader from '../../components/web-header'
import { HandInfoDetails, HandInfoSummary } from './components'
import { createGAEvent, GA_EVENT_NAMES } from '../../utils/ga-events'
import * as Clipboard from 'expo-clipboard'
import { getMaskedHandId } from '../../components/hand-listing-card/hand-listing-card.helper'
import { getImage } from '@poker-shots/assets'
import { SenseiLauncher } from './components/sensei-launcher/sensei-launcher.web'
import WebModal from '../../components/web-modal'
import { HandTaggingModal } from '../../components/hand-listing-card/hand-tagging-modal/hand-listing-modal.web'
import { TagCreationErrorModal } from '../../components/hand-listing-card/tag-creation-error-modal/tag-creation-error-modal.web'
import { HandInfoHeader } from '../../components/hand-info-header'

interface IHandInfo {
  route?: {
    params: {
      handData?: any
      selectedGameType?: any
      isRedirectFromBanner?: any
      screenNameRef?: any
      isTournament?: any
      isRivalHand?: any
    }
  }
  info?: {
    handData?: any
    selectedGameType?: any
    isRedirectFromBanner?: any
    screenNameRef?: any
    isTournament?: any
    isRivalHand?: any
  }
  screenName?: string
  senseiHidden?: boolean // hand info is used at sessiondetails where sensie launcher is separate so hiding it from here.
  customContainerStyle?: ViewStyle
}

export const HandInfo: React.FC<IHandInfo> = (props) => {
  const { route = null, info = null, screenName = '' } = props
  const { handData, selectedGameType, screenNameRef, isTournament, isRedirectFromBanner, isRivalHand } = route?.params || info || {}

  const handId = handData?.handId || handData?.hand_id
  const maskedHandId = getMaskedHandId(handId)

  const [editingTag, setEditingTag] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [isTagBookmarked, setIsTagBookmarked] = useState(false)
  const [isTagCreationErrorModalVisible, setIsTagCreationErrorModalVisible] = useState(false)
  const [isTagChanged, setIsTagChanged] = useState(false)

  const onBookmarkClick = useCallback(() => {
    setEditingTag(true)
    window?.updateIsInSidebarBackdrop?.(true)
    createGAEvent(GA_EVENT_NAMES.BOOKMARK_HAND_BUTTON_CLICKED, { screenName })
  }, [screenName])

  const onUpdateIsEditingTag = useCallback(() => {
    setEditingTag(false)
    window?.updateIsInSidebarBackdrop?.(false)
  }, [])

  const onUpdateIsTagCreationErrorModalVisible = useCallback(() => {
    setIsTagCreationErrorModalVisible(true)
  }, [])

  const onCloseIsTagCreationErrorModalVisible = () => {
    setIsTagCreationErrorModalVisible(false)
  }

  const handleSaveBookmark = (handId, isBookMarked = false) => {
    setIsTagBookmarked(isBookMarked)
    setIsTagChanged(true)
  }

  const fetchHandInfoDetails = async (): Promise<HandInfoDetailsResponse> => {
    const bigBlind = handData?.bigBlind || handData?.big_blind
    if (bigBlind && handId) {
      const result = await Api.getHandInfoDetails({
        hand_id: handId,
        user_id: AppConfig?.userId,
        big_blind: bigBlind
      })
      return result?.msg as HandInfoDetailsResponse
    }
  }

  const copyHandIdToClipboard = async () => {
    Clipboard.setStringAsync(handId)
    Clipboard.setStringAsync(handId)
    createGAEvent(GA_EVENT_NAMES.HAND_ID_COPY_CLICKED, { screenName })
  }

  const { data, isLoading, isError } = useQuery<HandInfoDetailsResponse>({
    queryKey: [`hand-info-details-${handData?.handId || handData?.hand_id}`],
    queryFn: fetchHandInfoDetails
  })

  const tagsDetails: Array<TagsDetailsItem> = data?.[0]?.user_tag || []

  if (isLoading) {
    return <LoaderView />
  }

  return (<>
    <View style={styles.stickyHeader}>
      <WebHeader title={'Hand Info'} shouldSHowBackButton={true} />
      {!isRedirectFromBanner &&
        <HandInfoHeader
          isTournament={isTournament}
          isRivalHand={isRivalHand}
          handData={handData}
          selectedGameType={selectedGameType}
          onBookmarkClick={onBookmarkClick}
          isTagBookmarked={isTagBookmarked}
          isTagChanged={isTagChanged} />}
    </View>
    <View style={styles.HandInfoContainer}>
      <View style={styles.TagsParentContainer}>
        <Tags tagsDetails={tagsDetails} containerStyle={styles.TagsConatainer} />
      </View>
      <View style={styles.HandInfoDetailsContainer}>
        <ScrollView style={styles.HandInfoSummaryContainer}>
          <View style={styles.HandInfoSummaryHeader}>
            <Text style={styles.sectionTitle}>Summary</Text>
            <View style={styles.CopyIconContainer}>
              <Text style={styles.HandId}>Hand Id: {maskedHandId}</Text>
              <CustomTouchableOpacity onPress={copyHandIdToClipboard}>
                <CustomImage source={getImage('copy_icon')} style={styles.copyIcon} />
              </CustomTouchableOpacity>
            </View>
          </View>
          <View style={styles.HandInfoContent}>
            <HandInfoSummary handInfoDetails={data?.[0]} tagsDetails={tagsDetails} />
          </View>
        </ScrollView>
        <View style={styles.HandInfoDetailsContent}>
          <View style={styles.HandInfoSummaryHeader}>
            <Text style={styles.sectionTitle}>Details</Text>
          </View>
          <HandInfoDetails handInfoDetails={data?.[0]} />
        </View>
      </View>
    </View>
    <SenseiLauncher
      info={{ handData: { ...handData }, selectedGameType }}
      screenName={screenName}
      screenNameRef={screenNameRef}
    />
    <WebModal isOpen={editingTag} onClose={onUpdateIsEditingTag} headerStyles={styles.ExtendedHeader} shouldShowDeleteIcon={false}>
      <HandTaggingModal
        editingTag={editingTag}
        onUpdateIsTagCreationErrorModalVisible={onUpdateIsTagCreationErrorModalVisible}
        handId={handId}
        isTournament={isTournament}
        onSaveBookmark={handleSaveBookmark}
        onUpdateIsEditingTag={onUpdateIsEditingTag}
        setErrorMessage={setErrorMessage}
      />
    </WebModal>
    <WebModal isOpen={isTagCreationErrorModalVisible} onClose={onCloseIsTagCreationErrorModalVisible} shouldShowDeleteIcon={false}>
      <TagCreationErrorModal
        onCloseIsTagCreationErrorModalVisible={onCloseIsTagCreationErrorModalVisible}
        selectedGameType={selectedGameType}
        errorMessage={errorMessage}
      />
    </WebModal>
  </>
  )
}
