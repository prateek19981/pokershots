import React, { FC } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import { styles } from './shapes.styles'

interface TriangleProps {
  style: StyleProp<ViewStyle>
}

export const TriangleUp: FC<TriangleProps> = (props) => <View style={[styles.Triangle, props.style]} />

export const TriangleDown: FC<TriangleProps> = (props) => <TriangleUp style={[styles.TriangleDown, props.style]} />

export const TriangleLeft: FC<TriangleProps> = (props) => <TriangleUp style={[styles.TriangleLeft, props.style]} />

export const TriangleRight: FC<TriangleProps> = (props) => <TriangleUp style={[styles.TriangleRight, props.style]} />
