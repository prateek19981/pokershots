import React, { FC } from 'react'
import { ScrollView, View, Text, StyleProp, ViewStyle, TextStyle, ImageStyle } from 'react-native'
import { styles } from './tags.styles'
import { getImage } from '@poker-shots/assets'
import { CustomImage } from '@poker-shots/components'

export interface TagsDetailsItem {
  tag_id: string
  tag: string
  is_internal: boolean
}

interface TagsInterface {
  tagsDetails?: Array<TagsDetailsItem>
  containerStyle?: StyleProp<ViewStyle>
  tagItemContainerStyle?: StyleProp<ViewStyle>
  tagItemTextStyle?: StyleProp<TextStyle>
  tagImageStyle?: StyleProp<ImageStyle>
  showTagsTitleAndIcon?: boolean
}

export const Tags: FC<TagsInterface> = (props) => {
  const { tagsDetails = [], containerStyle, tagItemContainerStyle, tagItemTextStyle, tagImageStyle, showTagsTitleAndIcon = true } = props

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
      {tagsDetails?.length > 0
        ? tagsDetails?.map((item: TagsDetailsItem, _) => (
          <View key={item?.key} style={[styles.TagItemContainer, tagItemContainerStyle]}>
            {item?.is_internal && item?.tag
              ? (
                <CustomImage source={getImage('pb_logo')} style={[styles.TagImage, tagImageStyle]} />
              )
              : null}
            <Text style={[styles.TagItemText, tagItemTextStyle]}>{item?.tag}</Text>
          </View>
        ))
        : null}
    </ScrollView>
  )
}
