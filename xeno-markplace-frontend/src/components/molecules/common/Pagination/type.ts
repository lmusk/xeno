export interface IPaging {
  page: number
}

export interface IProps {
  page?: number
  pageSize?: number

  total: number
  isLoading?: boolean
  onPageClick: (params: IPaging) => void
  showPager?: number
}
