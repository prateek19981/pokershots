import { Text } from 'react-native'
import classes from './sorting-filter-modal.module.css'
import { sortByValues } from './sorting-filter-modal.presets'
import { useFilterSortingStore } from '../../store/filter-sorting-store'
import { useState, useRef, useEffect } from 'react'
import deepClone from 'lodash/cloneDeep'
import { Icon } from '@baazi-games/rn-icomoon'
import { fonts } from '@poker-shots/theme/fonts'
import { IFilterStoreType } from '../../store/filter-sorting-store'

type HomeTourneyFilterModalProps = {
  filterDetails: IFilterStoreType
}

export const SortingFilterModal = (props: HomeTourneyFilterModalProps) => {
  const { filterDetails } = props
  const filterSortingDetails = useFilterSortingStore()
  const [sortingFilterState, setSortingFilterState] = useState(deepClone(filterSortingDetails))
  const [showModal, setShowModal] = useState(false)
  const [isDefaultFilter, setIsDefaultFilter] = useState(true)

  const modalRef = useRef(null)
  const containerRef = useRef(null)

  const handleToggleModal = () => {
    setShowModal((prev) => !prev)
  }

  useEffect(() => {
    if (sortingFilterState.sortBy === 'Time: Latest to oldest') {
      setIsDefaultFilter(true)
    } else {
      setIsDefaultFilter(false)
    }
  }, [sortingFilterState])

  const updateFilter = (sortBy) => {
    const newSortingFilterState = { ...sortingFilterState, sortBy }
    filterDetails.applyFilter(newSortingFilterState)
    setSortingFilterState(newSortingFilterState)
    handleToggleModal()
  }

  const handleFilterSelect = (value) => {
    updateFilter(value.value)
  }

  const getSortByText = () => {
    if (sortingFilterState?.sortBy.includes('Time:')) {
      return sortingFilterState?.sortBy.replace('Time:', '')
    }

    //  to make label consistent in mobile and desktop
    // else if (sortingFilterState?.sortBy.includes('Winnings:')) {
    //   return sortingFilterState?.sortBy.replace('Winnings:', '')
    // }
    return sortingFilterState?.sortBy
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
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
    <div className={classes.container} ref={containerRef}>
      <button
        className={`${classes.filterButton} ${!isDefaultFilter ? classes.activeFilterButton : ''}`}
        onClick={(e) => {
          e.stopPropagation()
          handleToggleModal()
        }}
      >
        {getSortByText()}
        {!showModal ? <Icon name={'table-arrow-down'} size={12} /> : <Icon name={'table-arrow-up'} size={12} />}
      </button>

      {showModal && (
        <div className={classes.modalContainer} ref={modalRef}>
          <ul className={classes.list}>
            {sortByValues.map((value, index) => (
              <li key={index} className={classes.listItem} onClick={() => handleFilterSelect(value)}>
                <Text style={[{ $$css: true, _: classes.filterDropDownText }, { fontFamily: fonts.regular }]}>{value.label}</Text>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
