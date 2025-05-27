import { debounce } from '@poker-shots/utils'
import { useRef, useState } from 'react'
import { Animated, NativeScrollEvent, NativeSyntheticEvent } from 'react-native'

export function useCollapsibleHeader(initialHeight: number = 100) {
    const headerHeight = useRef(new Animated.Value(initialHeight)).current
    const lastScrollY = useRef(0)
    const [isHeaderVisible, setIsHeaderVisible] = useState(true)

    const onScroll = debounce((e: NativeSyntheticEvent<NativeScrollEvent>) => {
        const currentOffset = e.nativeEvent.contentOffset.y
        lastScrollY.current = currentOffset
        // 300 (1.5 times estimated card height) is scroll offset post which header should go sticky.
        if (currentOffset > 300 && isHeaderVisible) {
            // Collapse
            Animated.timing(headerHeight, {
                toValue: 0,
                duration: 300,
                useNativeDriver: false
            }).start(() => setIsHeaderVisible(false))
        } else if (currentOffset <= 300 && !isHeaderVisible) {
            // Expand
            Animated.timing(headerHeight, {
                toValue: initialHeight,
                duration: 300,
                useNativeDriver: false
            }).start(() => setIsHeaderVisible(true))
        }
    }, 100)

    const animatedHeaderStyle = {
        height: headerHeight,
        overflow: 'hidden' as const
    }

    return {
        animatedHeaderStyle,
        onScroll
    }
}