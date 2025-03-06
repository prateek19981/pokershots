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
    const tempFilterDetails = deepClone(filterSortingDetails)
    tempFilterDetails.sortBy = sortBy
    filterSortingDetails.applyFilter(tempFilterDetails)
    handleToggleModal()

  }

  return <div className={classes.container}>
    <button className={classes.filterButton} onClick={handleToggleModal}>{filterSortingDetails.sortBy}</button>
    { showModal && <div className={classes.modalContainer} >
      <ul className={classes.list}>
        {
          sortByValues.map((value, index) => <li key={index} className={classes.listItem} onClick={() => updateFilter(value.value)}><Text style={{fontFamily: 'Inter', fontSize: 14, fontWeight: 400, color: '#212427'}}>{value.label}</Text></li>)
        }
      </ul>
    </div>}
  </div>

}
