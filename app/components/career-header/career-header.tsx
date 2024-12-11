import React, { memo, JSX } from 'react'
import { View } from 'react-native'
import { styles } from './career-header.styles'
import { CustomFastText, CustomImage } from '@poker-shots/components'
import moment from 'moment'
import {mobile, locationImage, timeLine} from '../../assets/images/career-header'

interface CareerHeaderProps {
  userName: string
  mobile: number | string
  location: string
  activeSince: string
}

const CareerHeaderComponent = (props: CareerHeaderProps): JSX.Element => {

  const {userName, mobile: mobileNo, location, activeSince} = props
  const formattedDate = moment(activeSince).format('MMMM,YY')

  return (
    <View style={styles.HeaderContainer}>
      <View style = {styles.HeaderRow}>
        <CustomFastText style={styles.UserName}>{userName}</CustomFastText>
        <View style = {styles.PhoneNoContainer}>
          <CustomImage source ={mobile} resizeMode='contain' style ={styles.Icons} />
          <CustomFastText style={styles.PhoneNo}>{mobileNo ?? '99xxxxxxx71'}</CustomFastText>
        </View>
      </View>
      <View style={styles.HeaderRow}>
        <View style ={styles.LocationContainer}>
          <CustomImage source={locationImage} resizeMode='contain' style={styles.Icons} />
          <CustomFastText style={styles.Location}>{location}</CustomFastText>
        </View>
        <View style={styles.PlayingStatusContainer}>
          <CustomImage source={timeLine} resizeMode='contain' style={styles.Icons} />
          <CustomFastText style={styles.PlayingStatus}>{`Since ${formattedDate}`}</CustomFastText>
        </View>
      </View>
    </View>
  )
}

export const CareerHeader = memo(CareerHeaderComponent)