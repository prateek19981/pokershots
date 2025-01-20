import { colors } from '@poker-shots/theme'
import React from 'react'
import { View, Text, Image, StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

type BannerCardProps = {
  title?: string
  subtitle?: string
  buttonText?: string
  onButtonPress?: () => void
  imageUri?: string
  containerStyle?: ViewStyle
  titleStyle?: TextStyle
  subtitleStyle?: TextStyle
  buttonStyle?: ViewStyle
  buttonTextStyle?: TextStyle
  imageStyle?: ImageStyle
}

export const BannerCard: React.FC<BannerCardProps> = ({
  title = 'Won Mega Splash',
  subtitle = "That's a MEGA Win!",
  buttonText = 'Checkout',
  onButtonPress,
  imageUri = 'https://path-to-treasure-chest-image',
  containerStyle,
  titleStyle,
  subtitleStyle,
  buttonStyle,
  buttonTextStyle,
  imageStyle
}) => (
  <View style={[styles.container, containerStyle]}>
    <View style={styles.textContainer}>
      <Text style={[styles.title, titleStyle]}>{title}</Text>
      <Text style={[styles.subtitle, subtitleStyle]}>{subtitle}</Text>
      <CustomTouchableOpacity style={[styles.button, buttonStyle]} onPress={onButtonPress}>
        <Text style={[styles.buttonText, buttonTextStyle]}>{buttonText}</Text>
        <Text style={styles.arrow}>&gt;</Text>
      </CustomTouchableOpacity>
    </View>
    <Image source={{ uri: imageUri }} style={[styles.image, imageStyle]} resizeMode="contain" />
  </View>
)

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.palette.greyF7,
    shadowColor: colors.palette.shadowColor,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 5
  },
  textContainer: {
    flex: 1,
    marginRight: 16
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.palette.black,
    marginBottom: 4
  },
  subtitle: {
    fontSize: 14,
    color: colors.palette.grey6E,
    marginBottom: 12
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.blueEA,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.palette.blueAFF
  },
  arrow: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.palette.blueAFF,
    marginLeft: 8
  },
  image: {
    width: 80,
    height: 80
  }
})
