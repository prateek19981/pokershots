import { Text } from 'react-native'
import classes from './sorting-filter-modal.module.css'
import { sortByValues } from './sorting-filter-modal.presets'
import { useFilterSortingStore } from '../../store/filter-sorting-store'
import { useState, useRef, useEffect } from 'react'
import deepClone from 'lodash/cloneDeep'
import { Icon } from '@baazi-games/rn-icomoon'
import { fonts } from '@poker-shots/theme/fonts'

export const SortingFilterModal = () => {
  const filterSortingDetails = useFilterSortingStore()
  const [sortingFilterState, setSortingFilterState] = useState(deepClone(filterSortingDetails))
  const [showModal, setShowModal] = useState(false)

  const modalRef = useRef(null)

  const handleToggleModal = () => {
    setShowModal(prev => !prev)
  }

  const updateFilter = (sortBy) => {
    const newSortingFilterState = { ...sortingFilterState, sortBy }
    sortingFilterState.applyFilter(newSortingFilterState)
    setSortingFilterState(newSortingFilterState)
    handleToggleModal()
  }

  const getSortByText = () => {
    if (sortingFilterState?.sortBy.includes('Time:')) {
      return sortingFilterState?.sortBy.replace('Time:', '')
    } else if (sortingFilterState?.sortBy.includes('Winnings:')) {
      return sortingFilterState?.sortBy.replace('Winnings:', '')
    }
    return sortingFilterState?.sortBy
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setShowModal(false)
      }
    }

    if (showModal) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showModal])

  return (
    <div className={classes.container}>
      <button className={classes.filterButton} onClick={handleToggleModal}>
        {getSortByText()}
        {!showModal ? <Icon name={'table-arrow-down'} size={12} /> : <Icon name={'table-arrow-up'} size={12} />}
      </button>

      {showModal && (
        <div className={classes.modalContainer} ref={modalRef}>
          <ul className={classes.list}>
            {sortByValues.map((value, index) => (
              <li
                key={index}
                className={classes.listItem}
                onClick={() => updateFilter(value.value)}
              >
                <Text
                  style={[
                    { $$css: true, _: classes.filterDropDownText },
                    { fontFamily: fonts.regular },
                  ]}
                >
                  {value.label}
                </Text>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
