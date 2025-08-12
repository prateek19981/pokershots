import React, { useState, useRef, FC, useMemo, useEffect } from 'react'
import { View } from 'react-native'
import { ProfileHeader, LoaderView, NetworkError } from '@poker-shots/components'
import { getAvatarImage, getImage, SVGS } from '@poker-shots/assets'
import { styles } from './pokershot-home.style'
import { CashComponentSection } from './cash-section/cash-section'
import { useQuery } from '@tanstack/react-query'
import { Api, AppConfig } from '@poker-shots/services'
import { UserData } from '@poker-shots/types'
import { PokerShotsHomeNavigator } from '../../navigation/pokershots-home-navigator/pokershots-home-navigator'
import { Device, getIsWeb } from '@poker-shots/utils'
import OverViewHeader from '../../components/overview-header'
import { useSharedValue } from 'react-native-reanimated'
import { PREFERRED_GAME_TYPE, sections } from './constants'
import { createGAEvent, GA_EVENT_NAMES } from '../../utils/ga-events'

interface PokerShotsHomeProps {
  route: any
}

export const PokerShotHome: FC<PokerShotsHomeProps> = (props) => {
  const { tabName, screenNameRef, showBackButton } = props.route?.params || {}
  const [profileHeaderHeight, setProfileHeaderHeight] = useState(0)
  const scrollY = useSharedValue(0)
  const isScrolling = useSharedValue(false)
  const profileHeaderRef = useRef()
  const lastCashScrollPosition = useRef(0)
  const lastTournamentScrollPosition = useRef(0)

  useEffect(() => {
    if (!Device.isWeb) {
      createGAEvent(GA_EVENT_NAMES.POKERSHOT_APP_LOADED, { screenName: 'PokerShotHome' })
    }
  }, [])

  const fetchUserData = async () => {
    const result = await Api.getUserInfo({})
    const userData = result?.response?.data?.[0]
    if (userData && userData.user_id) {
      AppConfig.userId = userData.user_id
    }
    return userData
  }

  const { data, isLoading, isError, refetch } = useQuery<UserData>({
    queryKey: ['user-info'],
    queryFn: fetchUserData
  })

  const userDetails = useMemo(
    () => ({
      profilePicture: getAvatarImage(data?.rank?.avatar_img ? `image_avatar_${data?.rank?.avatar_img}` : 'none'),
      username: data?.username,
      backgroundImage: getImage('profile_bg'),
      skillScore: Math.floor(data?.user_skill_score?.skill_score ?? 0),
      skillScoreRank: Math.floor(data?.user_skill_score?.skill_score_rank ?? 0),
      scoreDiff: data?.user_skill_score?.score_diff || 0,
      rankDiff: data?.user_skill_score?.rank_diff || 0,
      user_id: data?.user_id,
      preferred_game_type: data?.preferred_game_type || PREFERRED_GAME_TYPE.CASH
    }),
    [data]
  )

  const handleLayout = (event: any) => {
    const { height } = event.nativeEvent.layout
    if (!profileHeaderHeight) setProfileHeaderHeight(height)
  }

  const onTabChanged = (tabIndex) => {
    if (tabIndex) {
      scrollY.value = lastTournamentScrollPosition.current
    } else {
      scrollY.value = lastCashScrollPosition.current
    }

    // TODO: This is hack - need to update. Remove settimeout // UI was not updating
    // setTimeout(() => {
    //   profileHeaderRef.current?.adjustScrollPosition()
    // }, 500)
  }

  const onScrollEnd = (lastScrollPosition, type: 'cash' | 'tournament') => {
    if (type === 'cash') {
      lastCashScrollPosition.current = lastScrollPosition
    } else {
      lastTournamentScrollPosition.current = lastScrollPosition
    }

    // profileHeaderRef.current?.adjustScrollPosition()
    isScrolling.value = false
  }

  const onScrollStart = () => {
    isScrolling.value = true
  }

  const CashTabWrapper = (props) => (
    <CashComponentSection
      {...props}
      sections={sections}
      isTournament={false}
      scrollY={scrollY}
      onScrollEnd={(lastScrollPosition) => onScrollEnd(lastScrollPosition, 'cash')}
      onScrollStart={onScrollStart}
    />
  )

  const TournamentTabWrapper = (props) => (
    <CashComponentSection
      {...props}
      sections={sections}
      isTournament={true}
      scrollY={scrollY}
      onScrollEnd={(lastScrollPosition) => onScrollEnd(lastScrollPosition, 'tournament')}
      onScrollStart={onScrollStart}
    />
  )

  const tabs = useMemo(
    () => [
      {
        key: 'CASH_GAME',
        type: 'CASH_GAME',
        IconComponent: SVGS.CashGames,
        label: 'Cash Games',
        component: CashTabWrapper
      },
      {
        key: 'TOURNAMENTS',
        type: 'TOURNAMENTS',
        IconComponent: SVGS.TournamentIcon,
        label: 'Tournaments',
        component: TournamentTabWrapper
      }
    ],
    [scrollY, isScrolling]
  )

  if (isError) {
    return <NetworkError onRetry={refetch} />
  }

  if (isLoading) {
    return <LoaderView />
  }

  return (
    <View style={styles.container}>
      {!getIsWeb() && (
        <View onLayout={handleLayout}>
          <ProfileHeader
            ref={profileHeaderRef}
            height={profileHeaderHeight}
            handleLayout={handleLayout}
            userDetails={userDetails}
            scrollY={scrollY}
            isScrolling={isScrolling}
            showBackButton={showBackButton}
          />
        </View>
      )}

      {getIsWeb() && <OverViewHeader userDetails={userDetails} />}
      <PokerShotsHomeNavigator
        tabs={tabs}
        tabName={tabName}
        onTabChanged={onTabChanged}
        screenNameRef={screenNameRef}
        preferred_game_type={userDetails.preferred_game_type}
      />
    </View>
  )
}
