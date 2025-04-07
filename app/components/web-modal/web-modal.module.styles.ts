import { fonts } from '@poker-shots/theme/fonts'
import { palette } from '../../theme/palette'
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
    zIndex: 1000,
    fontFamily: fonts.regular
  },
  modalContainer: {
    width: 360,
    maxHeight: 540,
    maxWidth: 500,
    backgroundColor: 'white',
    borderRadius: 16,
    boxShadow: '0px 2px 10px 0px rgba(0, 0, 0, 0.43)',
    overflow: 'hidden'
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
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
  },
  closeButtonPreflopText: {
    color: palette.white,
    backgroundColor: palette.blue005
  },
  closeButtonPreflop: {
    marginLeft: 'auto',
    color: palette.white,
    cursor: 'pointer',
    transform: 'scale(1.5)',
    marginRight: 16
  }

}