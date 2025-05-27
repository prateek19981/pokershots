import { colors } from '@poker-shots/theme'
import React from 'react'
import { Modal, Text, TouchableWithoutFeedback, View } from 'react-native'
import { styles } from './preflop-guide-modal.styles'
import { GuideContent, GuideHeading } from './preflop-guide-modal.props'
import { CustomTouchableOpacity } from '@poker-shots/components'
import { Device } from '@poker-shots/utils'
import WebModal from '../../../../components/web-modal'

interface PreflopGuideModalProps {
  showGuide: boolean
  setShowGuide: React.Dispatch<React.SetStateAction<boolean>>
}
export const PreflopGuideModal: React.FC<PreflopGuideModalProps> = (props: PreflopGuideModalProps) => {
  const { showGuide, setShowGuide } = props
  const isWeb = Device.isWeb

  // TODO: Need to convert this into Swipe modal and use ref to open and hide the modal
  return !isWeb ? (
    <Modal visible={!!showGuide} transparent>
      <View style={styles.ModalContainer}>
        <TouchableWithoutFeedback onPress={() => setShowGuide(false)}>
          <View style={styles.Backdrop} />
        </TouchableWithoutFeedback>
        <View style={styles.ModalContent}>
          <View>
            <Text style={styles.GuideHeading}>{GuideHeading}</Text>
          </View>
          <View>
            {GuideContent.map((item, index) => (
              <Text style={styles.GuidePoints} key={index}>
                {item}
              </Text>
            ))}
          </View>
          <CustomTouchableOpacity
            onPress={() => {
              setShowGuide(false)
            }}
            style={styles.OkayButton}
          >
            <Text style={styles.OkayButtonText}>Okay</Text>
          </CustomTouchableOpacity>
        </View>
      </View>
    </Modal>
  ) : (
    <WebModal
      isOpen={showGuide}
      onClose={() => setShowGuide(false)}
      title={'How to use hand guide'}
      headerStyles={styles.CustomWebHeaderStyles}
      customModalOverlay={styles.CustomModalOverlay}
      customModlaContainer={styles.CustomModalContainer}
      headerTitleStyles={styles.GuideHeading}
    >
      <View style={styles.ModalContainer}>
        <View style={styles.ModalContent}>
          <View>
            {GuideContent.map((item, index) => (
              <Text style={styles.GuidePoints} key={index}>
                {item}
              </Text>
            ))}
          </View>
          <CustomTouchableOpacity
            onPress={() => {
              setShowGuide(false)
            }}
            style={styles.OkayButton}
          >
            <Text style={styles.OkayButtonText}>Okay</Text>
          </CustomTouchableOpacity>
        </View>
      </View>
    </WebModal>
  )
}
