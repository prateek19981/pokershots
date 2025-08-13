import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Dimensions, FlatList, Text, View, TouchableOpacity, NativeSyntheticEvent, NativeScrollEvent } from 'react-native'
import { CustomImage } from '../custom-image'
import { AUTO_SCROLL_INTERVAL, AUTO_SCROLL_START_DELAY, DUMMY_ARRAY, PREFLOP_IMAGE_CAROUSEL_DATA } from './preflop-image-constants'
import { styles } from './preflop-image-carousel.styles'
import { getImage } from '@poker-shots/assets'
import { PREFLOP_GUIDE_TITLE } from '../../screens/preflop-range/preflop-range.constants'

const { width } = Dimensions.get('window')
const imageWidth = width - 32

const PreflopImageCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const flatListRef = useRef<FlatList>(null)
  const autoScrollTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const currentStepRef = useRef(0)
  const imageCount = PREFLOP_IMAGE_CAROUSEL_DATA.length

  const stopAutoScroll = useCallback(() => {
    if (autoScrollTimerRef.current) {
      clearInterval(autoScrollTimerRef.current)
      autoScrollTimerRef.current = null
    }
  }, [])

  const startAutoScroll = useCallback(() => {
    stopAutoScroll()
    autoScrollTimerRef.current = setInterval(() => {
      const nextStep = (currentStepRef.current + 1) % imageCount
      currentStepRef.current = nextStep
      setActiveIndex(nextStep)
      const currentScrollIndex = Math.floor(currentStepRef.current / imageCount) * imageCount + nextStep
      flatListRef.current?.scrollToIndex({
        index: currentScrollIndex,
        animated: true
      })
    }, AUTO_SCROLL_INTERVAL)
  }, [])

  const restartAutoScroll = useCallback(() => {
    stopAutoScroll()
    setTimeout(() => startAutoScroll(), AUTO_SCROLL_START_DELAY)
  }, [startAutoScroll, stopAutoScroll])

  useEffect(() => {
    startAutoScroll()
    return () => {
      stopAutoScroll()
    }
  }, [startAutoScroll, stopAutoScroll])

  const goToSlide = useCallback((stepIndex: number) => {
    setActiveIndex(stepIndex)
    currentStepRef.current = stepIndex
    const scrollIndex = stepIndex
    flatListRef.current?.scrollToIndex({
      index: scrollIndex,
      animated: true
    })
    restartAutoScroll()
  }, [restartAutoScroll])

  const getActiveImage = (index) => PREFLOP_IMAGE_CAROUSEL_DATA[index % PREFLOP_IMAGE_CAROUSEL_DATA.length]

  const renderImage = useCallback(({ index }: { index: number }) => (
    <View style={styles.imageContainer}>
      <CustomImage
        resizeMode="contain"
        source={getImage(getActiveImage(index).image)}
        style={styles.image}
      />
    </View>
  ), [])

  const keyExtractor = useCallback((item) => item.id, [])

  const getItemLayout = useCallback((data: any, index: number) => ({
    length: imageWidth,
    offset: imageWidth * index,
    index
  }), [])

  const renderDot = useCallback((_, index: number) => (
    <TouchableOpacity
      key={index}
      style={[styles.paginationDot, index === activeIndex && styles.paginationDotActive]}
      onPress={() => goToSlide(index)}
    />
  ), [activeIndex, goToSlide])

  const renderPaginationDots = () => (
    <View style={styles.paginationOverlay}>
      {PREFLOP_IMAGE_CAROUSEL_DATA.map(renderDot)}
    </View>
  )

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollIndex = Math.round(e.nativeEvent.contentOffset.x / imageWidth)
    const stepIndex = scrollIndex % imageCount
    setActiveIndex(stepIndex)
    currentStepRef.current = stepIndex
    restartAutoScroll()
  }

  return (
    <View style={styles.container}>
      <Text style={styles.guideTitle}>{PREFLOP_GUIDE_TITLE}</Text>
      <View style={styles.carouselContainer}>
        <FlatList
          ref={flatListRef}
          data={DUMMY_ARRAY}
          renderItem={renderImage}
          keyExtractor={keyExtractor}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          getItemLayout={getItemLayout}
          onMomentumScrollEnd={onScrollEnd}
        />
        {renderPaginationDots()}
      </View>
    </View>
  )
}

export default React.memo(PreflopImageCarousel)