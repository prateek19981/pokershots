import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { INSIGHTS_TABS } from '../../constants'
import { ScreensMap } from '@poker-shots/constants'
import { styles } from './insights.styles'
import { CustomTouchableOpacity, Opponents, PerformanceAnalysis } from '../../components'
import { useNavigation } from '@react-navigation/native'
import { TABS_VS_LABLES } from './insights.constants'
import WebHeader from '../../components/web-header'
import { SVGS } from '@poker-shots/assets'

interface InsightScreenProps {
  route: any
}

export const InsightScreen = (props: InsightScreenProps) => {
  const { tabName } = props.route?.params || {}
  const [selectedTab, setSelectedTab] = useState(tabName)

  useEffect(() => {
    if (tabName) {
      setSelectedTab(tabName)
    }
  }, [tabName])

  const navigation = useNavigation()

  const TABS = [
    {
      name: INSIGHTS_TABS.performanceAnalysis.name,
      component: PerformanceAnalysis,
      options: { title: INSIGHTS_TABS.performanceAnalysis.label },
      initialProps: {}
    },
    {
      name: INSIGHTS_TABS.opponents.name,
      component: Opponents,
      options: { title: INSIGHTS_TABS.opponents.label },
      initialProps: {}
    }
  ]

  useEffect(() => {
    if (tabName) {
      navigation.setParams({ tabName: null })
      navigation.navigate(tabName)
    }
  }, [tabName, navigation])

  const currentTab = TABS.find((tab) => tab.name === selectedTab)
  const { initialProps: webInitialProps, component: WebScreen } = currentTab || {}

  const navigateToSearch = () => {
    navigation.navigate(ScreensMap.SearchAndCompare.name, { fromInsights: true })
  }

  return (
    <View style={styles.MainContainer}>
      <WebHeader
        title={TABS_VS_LABLES[selectedTab]}
        rightComponent={
          <CustomTouchableOpacity style={styles.SearchIcon} onPress={navigateToSearch}>
            <SVGS.SearchIcon width={24} height={24} />
          </CustomTouchableOpacity>
        }
      />
      <WebScreen {...webInitialProps} />
    </View>
  )
}
