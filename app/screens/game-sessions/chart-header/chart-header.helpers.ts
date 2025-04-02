export  const shouldShowEVToggle = (date) => {
  const end = new Date(date)
  const limit = new Date('2025-02-13')
  return end < limit
}