import {  colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'

export const styles = {
  Container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.palette.white,
    paddingHorizontal: Device.horizontalScale(10),
    paddingVertical: Device.horizontalScale(6),
    marginVertical: Device.verticalScale(4),
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: colors.palette.greyE9E,
    shadowColor: colors.palette.greyE6B,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 6,
    marginHorizontal: 1
  },
  LeftSection: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'space-between'
  },
  RankSection: {
    marginRight: 16
  },
  TopRanks: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center'
  },
  RankImage: {
    width: '100%',
    height: '100%'
  },
  Rank: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#333333'
  },
  AvatarSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    width: 180
  },
  AvatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center'
  },
  AvatarImage: {
    width: '90%',
    height: '90%',
    borderRadius: 24
  },
  UserDetails: {
    marginLeft: 12
  },
  UserName: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333333'
  },
  StateName: {
    width: 82,
    fontSize: 14,
    color: '#666666'
  },
  SkillScore: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#333333'
  }
}