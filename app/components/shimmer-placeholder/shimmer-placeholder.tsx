import React, { useEffect } from 'react';
import { View, StyleSheet, StyleProp, ViewStyle, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Reanimated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { Device } from '@baazi-games/rn-utils-device';
import { colors } from 'app/theme/colors';
import { styles } from './shimmer-placeholder.style';

export enum ShimmerType {
  SHIMMER = 'shimmer',
  FADE_IN_OUT = 'fade',
  NONE = 'none',
}

interface CustomShimmerPlaceholderProps {
  style?: StyleProp<ViewStyle>;
  shimmerColors?: string[];
  count?: number;
  containerStyle?: StyleProp<ViewStyle>;
  shimmerType?: ShimmerType;
  duration?: number;
}

export const CustomShimmerPlaceholder: React.FC<CustomShimmerPlaceholderProps> = ({
  style,
  shimmerColors = [colors.palette.greyF0, colors.palette.greyE0, colors.palette.greyF0],
  count = 1,
  containerStyle,
  shimmerType = ShimmerType.SHIMMER,
  duration = 1000,
}) => {
  const screenWidth = Dimensions.get('window').width;
  const shimmerWidth = screenWidth * 1.5;
  const animatedValue = useSharedValue(-shimmerWidth);

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: animatedValue.value }],
  }));

  useEffect(() => {
    if (shimmerType === ShimmerType.SHIMMER) {
      animatedValue.value = withRepeat(
        withTiming(screenWidth, { duration }, () => {
          animatedValue.value = -shimmerWidth;
        }),
        -1, // Infinite repeat
        false // No reverse animation
      );
    }
  }, [shimmerType, duration, screenWidth]);

  if (shimmerType === ShimmerType.NONE) {
    return (
      <View style={[styles.staticPlaceholder, style, { backgroundColor: shimmerColors[0] }]} />
    );
  }

  return (
    <View style={[containerStyle]}>
      {new Array(count).fill(0).map((_, index) => (
        <View key={index} style={[styles.container, style]}>
          <View style={styles.overlay}>
            {shimmerType === ShimmerType.SHIMMER && (
              <Reanimated.View
                style={[
                  StyleSheet.absoluteFill,
                  shimmerStyle,
                  { width: shimmerWidth },
                ]}
              >
                <LinearGradient
                  colors={shimmerColors}
                  start={[0, 0.5]}
                  end={[1, 0.5]}
                  style={styles.gradient}
                />
              </Reanimated.View>
            )}
          </View>
        </View>
      ))}
    </View>
  );
};
