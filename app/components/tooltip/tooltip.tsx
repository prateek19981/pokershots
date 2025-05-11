import { Device } from '@baazi-games/rn-utils-device'
import React, { FC, ForwardedRef, forwardRef, Fragment, JSX, memo, Ref, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { FlexStyle, I18nManager, Modal, StyleProp, StyleSheet, View, ViewStyle } from 'react-native'
import { colors } from '../../theme'
import { delay } from '../../utils'
import { CustomSafeAreaAssets } from '../custom-safe-area-view'

import getTooltipCoordinate, { getElementVisibleWidth } from '../../utils/getTooltipCoordinate'

import { styles } from './tooltip.style'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

export interface TooltipRef {
  toggleTooltip: (val?: boolean) => Promise<void>
}

interface TooltipProps {
  withPointer?: boolean
  popover?: JSX.Element
  toggleOnPress?: boolean
  toggleAction?: 'onPress' | 'onLongPress'
  direction?: 'auto' | 'up' | 'down'
  height?: FlexStyle['height']
  width?: FlexStyle['width']
  containerStyle?: StyleProp<ViewStyle>
  pointerColor?: string
  onClose?: () => void
  onOpen?: () => void
  overlayColor?: string
  withOverlay?: boolean
  backgroundColor?: string
  highlightColor?: string
  skipAndroidStatusBar?: boolean
  statusBarTranslucent?: boolean
  ModalComponent?: typeof React.Component
  closeOnlyOnBackdropPress?: boolean
  children: React.ReactNode
  ref?: Ref<TooltipRef>
  isExpanded?: boolean
  tooltipLabelKey?: string
}

export const Tooltip: FC<TooltipProps> = memo(
  forwardRef((props, ref: ForwardedRef<TooltipRef>) => {
    const [isVisible, setIsVisible] = useState(false)
    const [yOffset, setYOffset] = useState(0)
    const [xOffset, setXOffset] = useState(0)
    const [elementWidth, setElementWidth] = useState(0)
    const [elementHeight, setElementHeight] = useState(0)
    const insets = CustomSafeAreaAssets.useSafeAreaInsets()

    const {
      withOverlay = true,
      overlayColor = colors.palette.white250,
      withPointer = true,
      toggleOnPress = true,
      toggleAction = 'onPress',
      height = 40,
      width = 150,
      backgroundColor = colors.palette.blue080,
      ModalComponent = Modal,
      closeOnlyOnBackdropPress = false,
      pointerColor,
      containerStyle = {},
      onClose,
      onOpen,
      statusBarTranslucent,
      direction = 'auto',
      isExpanded = false,
      tooltipLabelKey
    } = props

    const Triangle = ({ style, isDown }): JSX.Element => (
      <View style={StyleSheet.flatten([styles.Triangle, style, isDown ? styles.Down : {}])} />
    )

    const renderedElement = useRef<View>(null)

    const getElementPosition = (_e: number, check = false, toggleValue: boolean | undefined = undefined): void => {
      if (renderedElement.current) {
        renderedElement.current.measure(
          (_frameOffsetX, _frameOffsetY, newElementWidth = 0, newElementHeight = 0, pageOffsetX = 0, pageOffsetY = 0) => {
            setXOffset(pageOffsetX)
            setYOffset(Device.isIOS ? pageOffsetY : pageOffsetY - insets.top)
            setElementWidth(newElementWidth)
            setElementHeight(newElementHeight)
            // To prevent flickering of tooltip
            if ((newElementWidth > 0 || newElementHeight > 0) && check) {
              if (isVisible) {
                onClose?.()
              }
              if (toggleValue === undefined) {
                setIsVisible((prev) => !prev)
              } else {
                setIsVisible(toggleValue)
              }
            }
          }
        )
      }
    }

    useEffect(() => {
      requestAnimationFrame(getElementPosition)
    }, [])

    const toggleTooltip = useRef(async (value?: boolean): Promise<void> => {
      if (typeof value === 'boolean') {
        getElementPosition(0, true, value)
      } else {
        getElementPosition(0, true)
      }
      await delay(10)
      onClose?.()
    }).current

    const wrapWithPress = (
      toggleOnPressDefault: TooltipProps['toggleOnPress'],
      toggleActionDefault: TooltipProps['toggleAction'],
      children: React.ReactNode
    ): React.ReactNode => {
      if (toggleOnPressDefault) {
        return (
          <CustomTouchableOpacity {...{ [toggleActionDefault]: toggleTooltip }} delayLongPress={250}>
            {children}
          </CustomTouchableOpacity>
        )
      }
      return children
    }

    const getTooltipStyle = (): ViewStyle => {
      if (elementHeight > 0 || elementWidth > 0) {
        // Ensure height is a number
        const tooltipHeight = typeof height === 'number' ? height : 100 // fallback to 150 if not a number

        const spaceBelow = Device.screenHeight - (yOffset + elementHeight)
        const spaceAbove = yOffset
        let tooltipDirection: 'up' | 'down' = 'down'
        if (direction === 'auto') {
          // Check if text would be truncated at bottom
          const wouldBeTruncated = spaceBelow < tooltipHeight

          if (wouldBeTruncated && spaceAbove >= tooltipHeight) {
            tooltipDirection = 'up'
          } else if (spaceBelow >= tooltipHeight && spaceBelow >= 150) {
            tooltipDirection = 'down'
          } else if (spaceAbove >= tooltipHeight) {
            tooltipDirection = 'up'
          } else {
            // Not enough space either way, pick the side with more space
            tooltipDirection = spaceBelow > spaceAbove ? 'down' : 'up'
          }
        } else {
          tooltipDirection = direction as 'up' | 'down'
        }

        let { x, y } = getTooltipCoordinate(
          xOffset,
          yOffset,
          elementWidth,
          elementHeight,
          Device.screenWidth,
          Device.screenHeight,
          width,
          tooltipHeight,
          withPointer,
          tooltipDirection
        )

        // Adjust y position based on direction
        if (tooltipDirection === 'up') {
          y = y - tooltipHeight - elementHeight - 70
        }

        // Clamp y so tooltip never goes off the screen
        y = Math.max(0, Math.min(y, Device.screenHeight - tooltipHeight))

        const isUpward = tooltipDirection === 'up' ? 20 : 0

        const isGameSession =
          tooltipLabelKey === 'game_session' || (tooltipLabelKey === 'session_detail' && !isExpanded)
            ? 270
            : tooltipLabelKey === 'game_session' || (tooltipLabelKey === 'session_detail' && isExpanded)
            ? 150
            : 0
        const isExpandedWithSessionDetail =
          tooltipLabelKey === 'game_session' || (tooltipLabelKey === 'session_detail' && isExpanded) ? -105 : isExpanded ? 165 : x

        const top = isExpanded ? y - 40 : y + isUpward
        const left = isExpandedWithSessionDetail

        return StyleSheet.flatten([
          {
            position: 'absolute',
            [I18nManager.isRTL ? 'right' : 'left']: x,
            top,
            left: left + isGameSession,
            width,
            height: tooltipHeight,
            backgroundColor,
            zIndex: 9999
          },
          styles.ContainerDefaultStyle,
          containerStyle
        ])
      }

      return {}
    }

    const renderPointer = (tooltipY: FlexStyle['top']): JSX.Element | null => {
      const pastMiddleLine = yOffset > Number(tooltipY)
      if (elementHeight > 0 || elementWidth > 0) {
        const horizontalStyle = xOffset + getElementVisibleWidth(elementWidth, xOffset, Device.screenWidth) / 2 - 7.5
        const topWithPastMiddleLine = yOffset - 13
        const topWithoutPastMiddleLine = yOffset + elementHeight - 2
        const topStyle = pastMiddleLine ? topWithPastMiddleLine : topWithoutPastMiddleLine
        const expandedGraphTop = pastMiddleLine ? topWithPastMiddleLine * 1.117 : topWithoutPastMiddleLine * 0.9045
        const expandedGraphHorizintalStyle = horizontalStyle * 0.9518

        return (
          <View
            style={[
              {
                ...styles.DefaultAbsoluteStyle,
                zIndex: Device.isAndroid ? 0 : 10,
                top: isExpanded ? expandedGraphTop : topStyle,
                [I18nManager.isRTL ? 'right' : 'left']: isExpanded ? expandedGraphHorizintalStyle : horizontalStyle
              },
              isExpanded && styles.ExpandIconArrowStyle
            ]}
          >
            <Triangle style={[{ borderBottomColor: pointerColor || backgroundColor }, styles.BorderColor]} isDown={pastMiddleLine} />
          </View>
        )
      }
      return null
    }

    const renderContent = (withTooltip: boolean): React.ReactNode | null => {
      const { popover } = props
      if (!withTooltip) {
        return wrapWithPress(toggleOnPress, toggleAction, props.children)
      }

      const tooltipStyle = getTooltipStyle()

      if (tooltipStyle) {
        return (
          <View>
            {/* {renderHighlightedButton()} */}
            {withPointer && renderPointer(tooltipStyle.top)}
            <View style={[tooltipStyle, isExpanded && styles.ExpandIconStyle]}>{popover}</View>
          </View>
        )
      }
      return null
    }

    const RenderStaticModalContent = (): JSX.Element => (
      <Fragment>
        <CustomTouchableOpacity
          style={[styles.Container, { backgroundColor: withOverlay ? overlayColor : colors.palette.transparent }]}
          onPress={toggleTooltip}
          activeOpacity={1}
        />
        <View style={styles.CloseOnlyOnBackdropPressViewWrapper}>{renderContent(true)}</View>
      </Fragment>
    )

    const RenderTogglingModalContent = (): JSX.Element => (
      <CustomTouchableOpacity
        style={[styles.Container, { backgroundColor: withOverlay ? overlayColor : colors.palette.transparent }]}
        onPress={toggleTooltip}
        activeOpacity={1}
      >
        {renderContent(true)}
      </CustomTouchableOpacity>
    )

    const RenderModalContent = (): JSX.Element => {
      if (closeOnlyOnBackdropPress) {
        return <RenderStaticModalContent />
      } else {
        return <RenderTogglingModalContent />
      }
    }

    useImperativeHandle(ref, () => ({ toggleTooltip }))

    const onRequestClose = (): void => {
      setIsVisible(false)
      onClose?.()
    }

    return (
      <View collapsable={false} ref={renderedElement}>
        {renderContent(false)}
        {ModalComponent && (
          <ModalComponent
            statusBarTranslucent={statusBarTranslucent}
            animationType="fade"
            visible={isVisible}
            transparent
            onDismiss={onClose}
            onShow={onOpen}
            onRequestClose={onRequestClose}
          >
            <RenderModalContent />
          </ModalComponent>
        )}
      </View>
    )
  })
)
