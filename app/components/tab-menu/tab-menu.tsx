import React, { useCallback, useState } from 'react'
import { View, Text, TouchableOpacity, StyleProp, TextStyle, ViewStyle } from 'react-native'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import { styles } from './tab-menu.style'

interface Tab {
  label: string
  icon: string
}

interface TabMenuProps {
  /** Array of tab items with label and icon */
  tabs: Tab[]
  /** Callback function triggered when a tab is pressed */
  onTabPress?: (index: number) => void
  /** Custom renderer for the active tab's content */
  renderTab?: (activeTab: Tab) => React.ReactNode
  /** Custom styles for the container */
  containerStyle?: StyleProp<ViewStyle>
  /** Custom styles for individual tabs */
  tabStyle?: StyleProp<ViewStyle>
  /** Custom styles for tab text */
  tabTextStyle?: StyleProp<TextStyle>
  /** Custom styles for the active tab text */
  activeTabTextStyle?: StyleProp<TextStyle>
  /** Custom styles for the active indicator */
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
