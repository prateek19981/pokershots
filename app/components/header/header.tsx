import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { SVGS } from '@baazi-games/poker-shots/assets'
import { colors } from 'app/theme/colors'

interface HeaderProps {
  title: string
  backgroundColor?: string
  backIcon?: string
  leftComponent?: React.ReactNode
  rightComponent?: React.ReactNode
  onBackPress?: () => void
}

export const Header: React.FC<HeaderProps> = ({
  title,
  backgroundColor = colors.palette.white,
  leftComponent,
  rightComponent,
  onBackPress
}) => (
  <View style={[styles.container, { backgroundColor }]}>
    <View style={styles.left}>
      {leftComponent
        ? (
          leftComponent
        )
        : (
          <TouchableOpacity onPress={onBackPress} style={styles.backButton}>
            <SVGS.HeaderBackIcon />
          </TouchableOpacity>
        )}
    </View>
    <Text style={styles.title}>{title}</Text>
    {!!rightComponent && <View style={styles.right}>{rightComponent}</View>}
  </View>
)

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyDC
  },
  left: {
    flex: 1
  },
  backButton: {
    padding: 8
  },
  title: {
    flex: 2,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.palette.black00
  },
  right: {
    flex: 1,
    alignItems: 'flex-end'
  }
})
