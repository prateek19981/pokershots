import React, {ReactNode} from 'react'
import {styles} from './web-modal.module.styles'

interface ModalProps {
  title?: string
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  headerStyles?: object
  headerTitleStyles?: object
  isPreflop?: boolean
  customModalOverlay?: object
  customModlaContainer?: object
  shouldShowDeleteIcon?: boolean
}

const WebModal: React.FC<ModalProps> = ({ title, isOpen, onClose, headerStyles = {}, headerTitleStyles = {}, isPreflop, children, customModalOverlay = {}, customModlaContainer = {}, shouldShowDeleteIcon = true}) => {
  if (!isOpen) return null

  const renderDeteteButton = () => <button
    onClick={onClose}
    style={styles.closeButton}
  >
    <span style={styles.closeButtonText}>×</span>
  </button>

  return (
    <div style={{...styles.modalOverlay, ...customModalOverlay}}>
      <div style={{...styles.modalContainer, ...customModlaContainer}}>
        {shouldShowDeleteIcon && <div style={{...styles.modalHeader, ...headerStyles}}>
          <h2 style={{...styles.modalTitle, ...headerTitleStyles}}>{title}</h2>
          {!isPreflop
            ? renderDeteteButton()
            : <span style={styles.closeButtonPreflop}  onClick={onClose}>×</span>}
        </div>}
        <div >
          {children}
        </div>
      </div>
    </div>
  )
}

export default WebModal