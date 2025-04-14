import {useState} from 'react'

export const useModalManager = () => {
  const [modalState, setModalState] = useState({
    showModal: false,
    data: null
  })

  const updateModalState = (data) => {
    if (!data || modalState.showModal) return

    setModalState({
      showModal: true,
      data: data
    })
  }

  const closeHandHistoryModal = () => {
    setModalState(prevState => ({
      ...prevState,
      showModal: false
    }))
  }

  return {
    modalState,
    updateModalState,
    closeHandHistoryModal
  }
}