export const FILTERS = [
  { title: 'Show All', key: 'filterShowAll', enabled: true, order: 1 },
  { title: 'Top 20%', key: 'filterTop', enabled: true, order: 2 },
  { title: 'Mid 20-50%', key: 'filterMid', enabled: true, order: 3 },
  { title: 'Bottom 50%', key: 'filterBottom', enabled: true, order: 4 }
]

export interface IFilterDetails {
  filterShowAll: boolean
  filterTop: boolean
  filterMid: boolean
  filterBottom: boolean
}

export interface FilterStore {
  filterDetails: IFilterDetails
  applyFilter: (filter: Partial<IFilterDetails>) => void
}

export const defaultFilterDetails = {
  filterShowAll: true,
  filterTop: false,
  filterMid: false,
  filterBottom: false
}

export interface MoreInfoStore {
  showMoreFilterModal: boolean
  setShowMoreFilterModal: (status: boolean) => void
}
