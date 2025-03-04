import React, {ReactNode} from 'react'
import {styles} from './web-modal.module.styles'

interface ModalProps {
  title: string
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  headerStyles?: object
  headerTitleStyles?: object
  isPreflop: boolean
}

const WebModal: React.FC<ModalProps> = ({ title, isOpen, onClose, headerStyles = {}, headerTitleStyles = {}, isPreflop, children }) => {
  if (!isOpen) return null

  return (
    <div style={styles.modalOverlay}>
      <div style={styles.modalContainer}>
        <div style={{...styles.modalHeader, ...headerStyles}}>
          <h2 style={{...styles.modalTitle, ...headerTitleStyles}}>{title}</h2>
          {!isPreflop
            ? <button
              onClick={onClose}
              style={styles.closeButton}
            >
              <span style={styles.closeButtonText}>×</span>
            </button>
            : <span style={styles.closeButtonPreflop}  onClick={onClose}>×</span>}
        </div>
        <div >
          {children}
        </div>
      </div>
    </div>
  )
}

export default WebModal