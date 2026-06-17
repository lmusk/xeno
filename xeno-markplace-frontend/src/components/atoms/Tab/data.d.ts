export interface iTab {
  children: any,
  listTab?: string,
  handlePageClick:(index: number, type: string) => void
}
