import React, { useEffect, useState } from 'react'
import { View} from 'react-native'
import { INSIGHTS_TABS } from '../../constants'
import { styles } from './insights.styles'
import { Opponents, PerformanceAnalysis } from '../../components'
import { useNavigation } from '@react-navigation/native'
import {TABS_VS_LABLES} from './insights.constants'
import WebHeader from '../../components/web-header'

interface InsightScreenProps {
  route: any
}

export const InsightScreen = (props: InsightScreenProps) => {
  const { tabName } = props.route?.params || {}
  const [selectedTab, setSelectedTab] = useState(tabName)

  useEffect(() => {
    if (tabName){setSelectedTab(tabName)}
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
      navigation.setParams({ tabName: null }) // Reset tabName to avoid loops
      navigation.navigate(tabName)
    }
  }, [tabName, navigation])

  const currentTab = TABS.find(tab => tab.name === selectedTab)
  const {initialProps: webInitialProps, component: WebScreen} = currentTab || {}

  return (
    <View style={styles.MainContainer}>
      <WebHeader title={ TABS_VS_LABLES[selectedTab]} />
      <WebScreen {...webInitialProps} />
    </View>
  )
}
