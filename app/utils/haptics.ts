import * as Haptics from 'expo-haptics'

const impactAsync = (feedbackType: Haptics.ImpactFeedbackStyle) => {
  Haptics.impactAsync(feedbackType).then()
}

const notificationAsync = (feedbackType: Haptics.NotificationFeedbackType) => {
  Haptics.notificationAsync(feedbackType).then()
}

export const AppHaptics = {
  impactAsync,
  notificationAsync,
  ImpactFeedbackStyle: Haptics.ImpactFeedbackStyle,
  NotificationFeedbackType: Haptics.NotificationFeedbackType
}
