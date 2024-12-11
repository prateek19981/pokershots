import React, { useCallback, useState } from 'react'
import { View, Text, TouchableOpacity, StyleProp, TextStyle, ViewStyle } from 'react-native'
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons'
import { styles } from './tab-menu.style'

interface Tab {
  label: string
  icon: string
}

interface TabMenuProps {
  tabs: Tab[]
  onTabPress?: (index: number) => void
  renderTab?: (activeTab: Tab) => React.ReactNode
  containerStyle?: StyleProp<ViewStyle>
  tabStyle?: StyleProp<ViewStyle>
  tabTextStyle?: StyleProp<TextStyle>
  activeTabTextStyle?: StyleProp<TextStyle>
  activeIndicatorStyle?: StyleProp<ViewStyle>
}

export const TabMenu: React.FC<TabMenuProps> = ({
  tabs,
  onTabPress,
  renderTab,
  containerStyle,
  tabStyle,
  tabTextStyle,
  activeTabTextStyle,
  activeIndicatorStyle
}) => {
  const [activeTab, setActiveTab] = useState(0)

  const handleTabPress = useCallback((index: number) => () => {
    setActiveTab(index)
    onTabPress?.(index)
  }, [])

  return (
    <View>
      <View style={[styles.container, containerStyle]}>
        {tabs?.map((tab, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.tab, tabStyle]}
            onPress={handleTabPress(index)}
          >
            <Icon
              name={tab.icon}
              size={24}
              color={index === activeTab ? styles.activeTabText.color : styles.tabText.color}
            />
            <Text
              style={[
                styles.tabText,
                tabTextStyle,
                index === activeTab && [styles.activeTabText, activeTabTextStyle]
              ]}
            >
              {tab.label}
            </Text>
            {index === activeTab && (
              <View style={[styles.activeIndicator, activeIndicatorStyle]} />
            )}
          </TouchableOpacity>
        ))}
      </View>
      <View>{renderTab?.(tabs[activeTab])}</View>
    </View>
  )
}
