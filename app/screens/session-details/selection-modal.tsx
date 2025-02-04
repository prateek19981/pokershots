import { SwipeModal, SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import { colors } from '@poker-shots/theme'
import { CheckBox } from '@rneui/base'
import { useRef, useState } from 'react'
import { Text } from 'react-native'
import { StyleSheet, View, ViewStyle } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CustomTouchableOpacity } from '../../components/custom-touchable-opacity'
import { Icon } from '@baazi-games/rn-icomoon'

interface IUseModalProps {
  options: { label: string; value: string }[]
  title: string
}

export const useSelectionModal = ({ options, title }: IUseModalProps) => {
  const [selectedValue, setFilters] = useState(options?.[0]?.value || '')
  const modalRef = useRef<SwipeModalRef | null>()

  const onBackdropPress = () => {
    modalRef.current?.hide()
  }

  const onItemPress = (option) => {
    setFilters(option.value)
    modalRef.current?.hide()
  }

  const openModal = () => {
    modalRef.current?.show()
  }

  const ModalComponent = (
    <SwipeModal
      tag={'PreflopRangeModal'}
      ref={(ref) => (modalRef.current = ref)}
      isVisible={false}
      showHeader={false}
      slideDirection={'bottom'}
      onBackdropPress={onBackdropPress}
      containerStyle={styles.ModalContainer}
    >
      <View style={styles.SelectionContainer}>
        <Text style={styles.SelectionTitle}>{title}</Text>
        <SafeAreaView edges={['bottom']}>
          {options.map((option) => (
            <CustomTouchableOpacity onPress={() => onItemPress(option)}>
              <View style={styles.LabelContainer}>
                <Text style={styles.LabelText}>{option.label}</Text>
                <CheckBox
                  checked={selectedValue === option.value}
                  checkedIcon={<Icon name={'radio-checked'} size={20} color={colors.palette.blue04} />}
                  uncheckedIcon={<Icon name={'radio-unchecked'} size={20} color={colors.palette.blue04} />}
                  checkedColor={colors.palette.blue04}
                  onPress={() => onItemPress(option)}
                />
              </View>
            </CustomTouchableOpacity>
          ))}
        </SafeAreaView>
      </View>
    </SwipeModal>
  )

  return { selectedValue, openModal, ModalComponent }
}

const styles = StyleSheet.create({
  ModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  SelectionContainer: {
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16
  },
  SelectionTitle: {
    paddingVertical: 16,
    paddingLeft: 16,
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '500'
  },

  LabelContainer: {
    width: '100%',
    borderTopWidth: 1,
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.greyF1,
    paddingLeft: 16,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row'
  },

  LabelText: {
    color: colors.palette.black212,
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 16
  }
})
