import React, { ReactNode, useRef, useEffect } from 'react'
import { styles } from './web-modal.module.styles'
import { SVGS } from '@poker-shots/assets'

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

const WebModal: React.FC<ModalProps> = ({
  title,
  isOpen,
  onClose,
  headerStyles = {},
  headerTitleStyles = {},
  isPreflop,
  children,
  customModalOverlay = {},
  customModlaContainer = {},
  shouldShowDeleteIcon = true
}) => {
  if (!isOpen) return null

  const modalRef = useRef<HTMLDivElement>(null)

  // Handle outside click
  const handleOverlayClick = (e: React.MouseEvent) => {
    // If the click is directly on the overlay (not on the modal content)
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  const renderDeleteButton = () => (
    <button onClick={onClose} style={styles.closeButton}>
      <SVGS.CancelIcon />
    </button>
  )

  return (
    <div
      style={{ ...styles.modalOverlay, ...customModalOverlay }}
      onClick={handleOverlayClick} // Add click handler to the overlay
    >
      <div ref={modalRef} style={{ ...styles.modalContainer, ...customModlaContainer }}>
        {shouldShowDeleteIcon && (
          <div style={{ ...styles.modalHeader, ...headerStyles }}>
            <h2 style={{ ...styles.modalTitle, ...headerTitleStyles }}>{title}</h2>
            {!isPreflop ? (
              renderDeleteButton()
            ) : (
              <span style={styles.closeButtonPreflop} onClick={onClose}>
                ×
              </span>
            )}
          </div>
        )}
        <div>{children}</div>
      </div>
    </div>
  )
}

export default WebModal
