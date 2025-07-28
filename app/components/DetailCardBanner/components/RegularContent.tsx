import React from 'react'
import { View, Text } from 'react-native'
import Icon from '@expo/vector-icons/EvilIcons'
import { styles } from '../detail-card-banner.style'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'
import { colors } from '@poker-shots/theme'

export const RegularContent = ({ title, showCheckout, onPress, paginationDots }) => (
  <View style={styles.BannerContent}>
    <View>
      <Text style={styles.BannerTitle}>{title}</Text>
    </View>
    {showCheckout && (
      <CustomTouchableOpacity style={styles.BannerButton} onPress={onPress}>
        <Text style={styles.ButtonText}>Checkout</Text>
        <View style={styles.Navigate}>
          <Icon name={'chevron-right'} size={20} style={styles.CheckoutIcon} color={colors.palette.blue04} />
        </View>
      </CustomTouchableOpacity>
    )}
    {paginationDots}
  </View>
)
