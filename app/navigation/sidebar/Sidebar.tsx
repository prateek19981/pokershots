// Library
import React, { useEffect, useState } from 'react'
import { View, ScrollView, TouchableOpacity, Text, Animated } from 'react-native'
import { useNavigation, NavigationProp } from '@react-navigation/native'
import Icon from 'react-native-vector-icons/MaterialIcons'
import { colors } from '@poker-shots/theme'

// Constants
import { SIDEBAR_MENU_ITEMS, DEFAULT_SCREEN, SidebarItem, SidebarSection } from './sidebar.constants'
import { SVGS } from '@poker-shots/assets'

// Helpers
import {
  getSectionIconColor,
  getSectionStyles,
  getSectionTextStyles,
  getSubmenuItemStyles,
  getSubmenuIconColor,
  getSubmenuTextStyles,
  getSectionState
} from './sidebar.helpers'

// Styles
import { styles } from './sidebar.styles'
import { createGAEvent, GA_EVENT_NAMES } from '../../utils/ga-events'
import { getScreenName } from './utils'

interface SidebarProps {
  preSelectedItem?: string
  preSelectedSection?: string
  preExpanded?: Record<string, boolean>
}

const Sidebar: React.FC<SidebarProps> = (props) => {
  const { screenNameRef = { current: '' }, isAnalysedHandsScreen } = props

  const navigation = useNavigation()
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ [DEFAULT_SCREEN.section]: false, ...props.preExpanded })
  const [selectedItem, setSelectedItem] = useState<string>(DEFAULT_SCREEN.title)
  const [selectedSection, setSelectedSection] = useState<string>(DEFAULT_SCREEN.section)
  const [isInBackdrop, setIsInBackdrop] = useState<boolean>(false)
  const pathname = window.location.pathname

  useEffect(() => {
    if (isAnalysedHandsScreen) {
      setSelectedSection('Study Zone')
      setSelectedItem('Analyse Tagged Hands')
      setExpanded((prev) => ({ ...prev, 'Study Zone': true }))
    }
  }, [isAnalysedHandsScreen])

  useEffect(() => {
    window.updateIsInSidebarBackdrop = (backDropCondition) => {
      setIsInBackdrop(backDropCondition)
    }
    createGAEvent(GA_EVENT_NAMES.POKERSHOT_APP_LOADED, { screenName: 'PokerShotHome' })

    return () => {
      createGAEvent(GA_EVENT_NAMES.POKERSHOT_APP_UNLOADED, { screenName: 'PokerShotHome' })
    }
  }, [])

  useEffect(() => {
    if (!['PokerShotHome'].includes(pathname)) {
      screenNameRef.current = getScreenName(selectedItem)
    }
  }, [selectedItem])

  useEffect(() => {
    if (DEFAULT_SCREEN.navigationParams) {
      navigation.navigate(DEFAULT_SCREEN.navigationParams.screen, DEFAULT_SCREEN.navigationParams.params)
    }
  }, [])

  const handlePress = (section: string, currIndex: number) => {
    setExpanded((prev) => ({ ...prev, [section]: !prev[section] }))
  }

  const handleNavigation = (item: SidebarItem, section: string) => {
    setSelectedItem(item.title)
    setSelectedSection(section)
    navigation.navigate(item.navigationParams.screen, item.navigationParams.params)
  }

  return (
    <View style={[styles.sidebarContainer, isInBackdrop ? { zIndex: 0 } : { zIndex: 9999 }]}>
      <View style={styles.scrollContent}>
        <View style={styles.logoContainer}>
          <SVGS.PokerShots style={styles.logo} />
          <Text style={styles.logoText}>PokerShots</Text>
        </View>
        <ScrollView style={styles.menuItemsContainer}>
          {SIDEBAR_MENU_ITEMS.map((section: SidebarSection, index) => {
            const { isExpandable, isExpanded, isSectionActive, isExpandedSectionItemSelected } = getSectionState(
              section,
              expanded,
              selectedItem,
              selectedSection
            )

            return (
              <View key={section.section} style={section.isLastItem && styles.LastItem}>
                <TouchableOpacity
                  style={[getSectionStyles({ isExpandable, isExpanded, isSectionActive }), isExpandable && { paddingTop: 12 }]}
                  onPress={() => {
                    createGAEvent(GA_EVENT_NAMES.SIDEBAR_ITEM_CLICKED, {
                      value: section.section
                    })
                    isExpandable
                      ? handlePress(section.section, index)
                      : section.navigationParams && handleNavigation(section, section.section)
                  }}
                >
                  <View style={styles.textContainer}>
                    <View style={styles.iconContainer}>
                      {section.IconComponent && (
                        <section.IconComponent
                          style={styles.icon}
                          color={getSectionIconColor({ isExpandable, isSectionActive, isExpandedSectionItemSelected })}
                        />
                      )}
                    </View>
                    <Text
                      style={getSectionTextStyles({
                        isExpandable,
                        isSectionActive,
                        isExpandedSectionItemSelected,
                        isLastIndex: section.isLastItem
                      })}
                    >
                      {section.section}
                    </Text>
                  </View>

                  {isExpandable && (
                    <Animated.View style={[styles.arrowContainer, { transform: [{ rotate: isExpanded ? '180deg' : '0deg' }] }]}>
                      <Icon
                        name="keyboard-arrow-down"
                        size={20}
                        color={isExpandedSectionItemSelected ? colors.palette.blue04 : colors.palette.grey646}
                      />
                    </Animated.View>
                  )}
                </TouchableOpacity>

                {isExpanded && (
                  <View style={styles.submenuContainer}>
                    {section.items?.map((item, index) => (
                      <TouchableOpacity
                        key={item.title}
                        style={[getSubmenuItemStyles(selectedItem === item.title), index === 0 && { marginTop: 12 }]}
                        onPress={() => {
                          createGAEvent(GA_EVENT_NAMES.SIDEBAR_SUBMENU_ITEM_CLICKED, { value: item.title })
                          handleNavigation(item, section.section)
                        }}
                      >
                        <View style={styles.subMenuItem}>
                          <View style={styles.iconContainer}>
                            {item.IconComponent && (
                              <item.IconComponent
                                style={styles.icon}
                                width={24}
                                height={24}
                                fill={getSubmenuIconColor(selectedItem === item.title)}
                                fillOuter={getSubmenuIconColor(selectedItem === item.title)}
                                fillInner={getSubmenuIconColor(selectedItem === item.title)}
                              />
                            )}
                          </View>
                          <Text style={getSubmenuTextStyles(selectedItem === item.title)}>{item.title}</Text>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            )
          })}
        </ScrollView>
      </View>
    </View>
  )
}

export default Sidebar
