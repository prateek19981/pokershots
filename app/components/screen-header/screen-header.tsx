import React, { memo, ReactNode } from 'react'
import { ColorValue, StatusBarProps, StyleProp, TextStyle, View, ViewStyle, Text } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { colors } from '../../theme'
import { Device } from '../../utils'

import { Header, HeaderProps } from '@rneui/base'
import { IconHeader } from '../icon-header/icon-header'
import { LinearGradient } from 'expo-linear-gradient'

import { styles } from './screen-header.styles'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { GA_EVENT_NAMES } from '../../utils/ga-events'
import { createGAEvent } from '../../utils/ga-events'
import { AppConfig } from '@poker-shots/services'

export interface ScreenHeaderProps extends HeaderProps {
  title?: string
  titleStyle?: StyleProp<TextStyle>
  showBackButton?: boolean
  onBackButtonPress?: () => void
  showUsername?: boolean
  showTitleDropDown?: boolean
  backButtonColor?: string
  titleColor?: string
  barStyle?: any
  isModal?: boolean
  isLinearGradient?: boolean
  linearGradientProps?: object
  titleIcon?: string
  statusBarProps?: StatusBarProps
  isHomeComponent?: boolean
}

const DefaultStatusBarProps: StatusBarProps = {
  animated: false,
  hidden: false,
  barStyle: 'light-content',
  translucent: true,
  networkActivityIndicatorVisible: true,
  showHideTransition: 'fade'
}

const BackButtonComponent = ({ backButtonColor, onBackButtonPress, isModal }) => (
  <IconHeader
    onPress={onBackButtonPress}
    icon={isModal && Device.isIOS ? 'header-cross' : 'header-back'}
    size={34}
    color={backButtonColor}
    style={styles.IconBack}
    hitSlop={styles.IconBackHitSlop}
  />
)

const HeaderLeftComponent = (props: any) => {
  const {
    showBackButton: isBackButtonEnable = true,
    backButtonColor = colors.headerTitleColor,
    onBackButtonPress,
    isModal,
    isHomeComponent = false,
    showBackButton = true
  } = props

  const navigation = useNavigation()

  const shouldShowBackButton = isBackButtonEnable && showBackButton

  const backNavigation = () => {
    if (isHomeComponent) {
      createGAEvent(GA_EVENT_NAMES.POKERSHOT_APP_UNLOADED, { screenName: 'PokerShotHome' })
    }
    onBackButtonPress || navigation.goBack()
  }

  return (
    shouldShowBackButton && <BackButtonComponent backButtonColor={backButtonColor} onBackButtonPress={backNavigation} isModal={isModal} />
  )
}

const HeaderRightComponent = ({ rightComponent }) => <View style={styles.ContainerRight}>{rightComponent as ReactNode}</View>

const HeaderCenterComponent = ({ customStyles, title, titleStyle }) => (
  <CustomTouchableOpacity style={customStyles.CenterContainer}>
    <Text style={[customStyles.HeaderTitle, titleStyle]}>{title}</Text>
  </CustomTouchableOpacity>
)

const getTitleComponent = (
  titleColor: ColorValue,
  title?: string,
  customStyles?: { [key: string]: ViewStyle },
  titleStyle?: StyleProp<TextStyle>
) => ({
  text: title,
  style: [customStyles?.HeaderTitle, customStyles?.HeaderTitleWidth, { color: titleColor }, titleStyle]
})

const ScreenHeaderComponent: React.FunctionComponent<ScreenHeaderProps> = (props) => {
  const {
    containerStyle,
    title,
    titleStyle,
    leftComponent,
    centerComponent,
    rightComponent,
    showTitleDropDown,
    titleColor = colors.headerTitleColor,
    barStyle = 'light-content',
    isModal = false,
    isLinearGradient = false,
    linearGradientProps = {},
    titleIcon = null,
    statusBarProps = DefaultStatusBarProps,
    handInfo = false,
    onBackButtonPress = () => {},
    isSenseiHeader = false,
    isHomeComponent = false,
    showBackButton = true
  } = props

  return (
    <Header
      ViewComponent={isLinearGradient ? LinearGradient : View}
      linearGradientProps={isLinearGradient ? linearGradientProps : {}}
      barStyle={barStyle}
      containerStyle={[
        styles.Container,
        isModal && Device.isIOS ? styles.IosModalContainer : null,
        containerStyle,
        handInfo && styles.Wrapper
      ]}
      statusBarProps={statusBarProps}
      leftComponent={leftComponent || (!isSenseiHeader && <HeaderLeftComponent {...props} showBackButton={showBackButton} />)}
      rightComponent={rightComponent || <HeaderRightComponent rightComponent={rightComponent} />}
      centerContainerStyle={styles.CenterContainer}
      leftContainerStyle={[styles.LeftContainer]}
      centerComponent={
        centerComponent ||
        ((showTitleDropDown || titleIcon) && <HeaderCenterComponent customStyles={styles} title={title} titleStyle={titleStyle} />) ||
        getTitleComponent(titleColor, title, styles, titleStyle)
      }
    />
  )
}

export const ScreenHeader = memo(ScreenHeaderComponent)
