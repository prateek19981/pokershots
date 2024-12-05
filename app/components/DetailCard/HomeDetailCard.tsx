import React from 'react'
import { View, StyleSheet, Text } from 'react-native'
import { CustomInfoBox } from '../CustomInfoBox/CustomInfoBox'

interface IHomeDetailCardProps {
  period: string
}
export const HomeDetailCard: React.FC<IHomeDetailCardProps> = (props) => (
  <View style={styles.detailsContainer}>
    <View style={styles.details}>
      <View>
        <Text>Time Played</Text>
      </View>
      <View>
        <Text style={styles.heading}>2232 Minutes</Text>
      </View>
      <View style={styles.childBox}>
        <CustomInfoBox
          infoBoxTitle="Sessions Played"
          infoBoxValue="443"
          height={100}
          width={160}
          backgroundColor="#CBCAFF"
        />
        <CustomInfoBox
          infoBoxTitle="Top Hand"
          infoBoxValue=""
          infoBoxChipContent="+23K"
          isTopHand={true}
          height={100}
          width={160}
          backgroundColor="#ADE9B0"
        />
        <CustomInfoBox
          infoBoxTitle="Hands Played"
          infoBoxValue="3.5K+"
          height={100}
          width={160}
          backgroundColor="#FAF0D0"
        />
        <CustomInfoBox
          infoBoxTitle="Win Rate"
          infoBoxValue="-38.5BB"
          height={100}
          width={160}
          backgroundColor="#FFCBD1"
        />
      </View>
    </View>
  </View>
)

const styles = StyleSheet.create({
  detailsContainer: {
    flex: 1,
    gap: 8,
    justifyContent: 'space-between'
  },
  details: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    gap: 8,
    shadowColor: '#E3E3E3',
    shadowOffset: {
      width: 0,
      height: 8
    },
    shadowOpacity: 0.7,
    shadowRadius: 6,
    elevation: 14
  },
  heading: {
    fontSize: 24,
    fontWeight: '800'
  },
  childBox: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignContent: 'center',
    flexWrap: 'wrap',
    marginTop: 8,
    gap: 16
  }
})
