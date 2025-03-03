export const styles = {
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000
  },
  modalContainer: {
    width: 360,
    maxWidth: 500,
    backgroundColor: 'white',
    borderRadius: 16,
    boxShadow: '0px 2px 10px 0px rgba(0, 0, 0, 0.43)',
    overflow: 'hidden'
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px'
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#373A3D',
    margin: 0
  },
  closeButton: {
    width: 24,
    height: 24,
    borderRadius: '50%',
    backgroundColor: '#E5E5E5',
    border: 'none',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer'
  },
  closeButtonText: {
    fontSize: '20px',
    color: '#666',
    lineHeight: 1
  }
  // modalContent: {
  //   padding: '16px'
  // }
}