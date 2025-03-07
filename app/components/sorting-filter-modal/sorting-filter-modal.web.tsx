import { Text, View } from 'react-native'
import classes from './sorting-filter-modal.module.css'
import { sortByValues } from './sorting-filter-modal.presets'
import { useFilterSortingStore } from '../../store/filter-sorting-store'
import { useState } from 'react'
import deepClone from 'lodash/cloneDeep'

export const SortingFilterModal = () => {
  const filterSortingDetails = useFilterSortingStore()
  const [showModal, setShwowModal] = useState(false)
  const handleToggleModal = () => {
    setShwowModal(!showModal)
  }
  const updateFilter = (sortBy) => {
    const currentFilterDetails = deepClone(filterSortingDetails)
    currentFilterDetails.sortBy = sortBy
    filterSortingDetails.applyFilter(currentFilterDetails)
    handleToggleModal()

  }

  return <div className={classes.container}>
    <button className={classes.filterButton} onClick={handleToggleModal}>{filterSortingDetails.sortBy}</button>
    { showModal && <div className={classes.modalContainer} >
      <ul className={classes.list}>
        {
          sortByValues.map((value, index) => <li key={index} className={classes.listItem} onClick={() => updateFilter(value.value)}><Text style={{ $$css: true, _: classes.filterDropDownText }}>{value.label}</Text></li>)
        }
      </ul>
    </div>}
  </div>

}
