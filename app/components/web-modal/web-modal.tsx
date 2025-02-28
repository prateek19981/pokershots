import React, {ReactNode} from 'react'
import {styles} from './web-modal.module.styles'

interface ModalProps {
  title: string
  isOpen: boolean
  onClose: () => void
  children: ReactNode
}

const WebModal: React.FC<ModalProps> = ({ title, isOpen, onClose, children }) => {
  if (!isOpen) return null

  return (
    <div style={styles.modalOverlay}>
      <div style={styles.modalContainer}>
        {/* WebModal Header */}
        <div style={styles.modalHeader}>
          <h2 style={styles.modalTitle}>{title}</h2>
          <button
            onClick={onClose}
            style={styles.closeButton}
          >
            <span style={styles.closeButtonText}>×</span>
          </button>
        </div>

        {/* WebModal Content */}
        <div style={styles.modalContent}>
          {children}
        </div>
      </div>
    </div>
  )
}

export default WebModal