import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated, Easing, StyleProp, View, ViewStyle } from 'react-native'

import { isNumber } from '@baazi-games/js-common-utils'
import { CustomImage } from '@baazi-games/poker-shots/components'

import { styles } from './icon-card.styles'
import { CardType, DeckType, getPokerDeckCardImage } from '@baazi-games/poker-shots/assets'

interface IconCardProps {
  cardType?: CardType
  deckType?: DeckType
  style?: StyleProp<ViewStyle>
  animated?: boolean
  supportDim?: boolean
  supportHighlight?: boolean
  contentFit?: any
}

export const IconCard = forwardRef((props: IconCardProps, ref) => {
  const { animated, supportHighlight, supportDim, deckType = 'classic', cardType = 'CB', style, contentFit = 'contain' } = props

  const iconSource = getPokerDeckCardImage(deckType, cardType)

  const imageRef = useRef(null)
  const imageContainerRef = useRef(null)

  const dim = useRef(new Animated.Value(0)).current
  const highlight = useRef(new Animated.Value(0)).current

  const cardTypeRef = useRef<CardType>(cardType)
  const deckTypeRef = useRef<DeckType>(deckType)

  const metadata = useMemo(() => ({
    dim: {
      opacity: dim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 0.75]
      })
    },
    highlight: {
      opacity: highlight
    }
  }), [])

  const setDim = useCallback((toggle = true, duration = 75, time = 0) => {
    const toValue = toggle ? 1 : 0
    if (isNumber(time) && time < duration) {
      time > 0 && dim.setValue(toggle ? time / duration : 1 - time / duration)
      Animated.timing(dim, {
        toValue,
        duration,
        useNativeDriver: true,
        easing: Easing.linear
      }).start()
    } else {
      dim.setValue(toValue)
    }
  }, [])

  const setHighlight = useCallback((toggle = true, duration = 75, time = 0) => {
    const toValue = toggle ? 1 : 0
    if (isNumber(time) && time < duration) {
      time > 0 && highlight.setValue(toggle ? time / duration : 1 - time / duration)
      Animated.timing(highlight, {
        toValue,
        duration,
        useNativeDriver: true,
        easing: Easing.linear
      }).start()
    } else {
      highlight.setValue(toValue)
    }
  }, [])

  const setIcon = useRef((icon: CardType, deckType?: DeckType) => {
    if (imageRef.current && (icon !== cardTypeRef.current || deckType !== deckTypeRef.current)) {

      cardTypeRef.current = icon

      if (deckType) {
        deckTypeRef.current = deckType
      }

      const source = getPokerDeckCardImage(deckTypeRef.current, icon)
      imageRef.current.setNativeProps({ source })
    }
  }).current

  const setDeckType = useRef((deckType: DeckType) => {
    if (deckType) {
      setIcon(cardTypeRef.current, deckType)
    }
  }).current

  const setNativeProps = useRef((nativeProps: object) => {
    imageContainerRef.current.setNativeProps(nativeProps)
  }).current

  useEffect(() => {
    deckTypeRef.current = deckType
  }, [deckType])

  useEffect(() => {
    cardTypeRef.current = cardType
  }, [cardType])

  useImperativeHandle(ref, () => ({ setIcon, setDim, setHighlight, setDeckType, setNativeProps }))

  return (
    <>
      {animated
        ? <Animated.View {...props} ref={imageContainerRef} style={[styles.Container, style]}>
          {iconSource ? <CustomImage contentFit={contentFit} ref={imageRef} style={styles.Image} source={iconSource} /> : null}
        </Animated.View>
        : <View {...props} ref={imageContainerRef} style={[styles.Container, style]}>
          {iconSource ? <CustomImage contentFit={contentFit} ref={imageRef} style={styles.Image} source={iconSource} /> : null}
        </View>
      }

      {supportHighlight ? (<Animated.View style={[styles.Container, style, styles.Highlight, metadata.highlight]} />) : null}
      {supportDim ? <Animated.View style={[styles.Container, style, styles.Dim, metadata.dim]} /> : null}
    </>
  )
})
