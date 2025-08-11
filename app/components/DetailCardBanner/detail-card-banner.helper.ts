export const truncateString = (input) => {
  if (!input || typeof input !== 'string') return ''
  return input.length > 22 ? input.slice(0, 20) + '..' : input
}

export const shouldRenderPaginationDots = (total: number) => total > 1

export const getUpdatedSubTitle = (subTitle) => {
  if (subTitle.length > 30) {
    return subTitle.slice(0, 28) + '..'
  }
  return subTitle
}
