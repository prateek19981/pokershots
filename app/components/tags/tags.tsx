import React, { FC } from 'react'
import { ScrollView, View, Text, StyleProp, ViewStyle, TextStyle, ImageStyle } from 'react-native'
import { styles } from './tags.styles'
import { ImageType, getImage } from '@poker-shots/assets'
import { CustomImage } from '@poker-shots/components'

export interface TagsDetailsItem {
  key: string
  title: string
  order: number
  isTagImage: boolean
  tagImage?: ImageType
}

interface TagsInterface {
  tagsDetails: Array<TagsDetailsItem>
  containerStyle?: StyleProp<ViewStyle>
  tagItemContainerStyle?: StyleProp<ViewStyle>
  tagItemTextStyle?: StyleProp<TextStyle>
  tagImageStyle?: StyleProp<ImageStyle>
  showTagsTitleAndIcon?: boolean
}

export const Tags: FC<TagsInterface> = (props) => {
  const { tagsDetails, containerStyle, tagItemContainerStyle, tagItemTextStyle, tagImageStyle, showTagsTitleAndIcon = true } = props

  return (
    <ScrollView
      horizontal={true}
      showsHorizontalScrollIndicator={false}
      overScrollMode={'always'}
      style={[styles.Container, containerStyle]}
      contentContainerStyle={styles.TagsContentContainer}
    >
      {showTagsTitleAndIcon
        ? (
          <View style={styles.TagsTitleAndIconContainer}>
            <CustomImage source={getImage('tags_icon')} style={styles.TagsIconImage} />
            <Text style={styles.TagsText}>{'Tags'}</Text>
          </View>
        )
        : null}
      {tagsDetails?.map((item: TagsDetailsItem, _) => (
        <View key={item?.key} style={[styles.TagItemContainer, tagItemContainerStyle]}>
          {item?.isTagImage || item?.tagImage
            ? (
              <CustomImage source={getImage(item?.tagImage || 'pb_logo')} style={[styles.TagImage, tagImageStyle]} />
            )
            : null}
          <Text style={[styles.TagItemText, tagItemTextStyle]}>{item?.title}</Text>
        </View>
      ))}
    </ScrollView>
  )
}
