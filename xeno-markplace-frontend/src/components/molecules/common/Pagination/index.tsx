import React, {memo} from "react"
import {IProps} from "./type"
import PagingItem from "@components/atoms/PagingItem"

const Pagination = memo(({
                           showPager = 2,
                           page = 1,
                           pageSize = 5,
                           total = 0,
                           onPageClick
                         }: IProps) => {

  const handlePaging = (page: number) => {
    onPageClick({page})
  }
  const totalPage = Math.ceil(total / pageSize)

  const pageItems = []
  for (let idem = page - showPager; idem <= page + showPager; idem++) {
    if (idem > 0 && idem <= totalPage) {

      pageItems.push(<PagingItem
        key={`pagingItem_${idem}`}
        page={page}
        type='number'
        active={idem === page}
        onClick={() => {
          handlePaging(idem)
        }}>{idem}</PagingItem>)
    }
  }

  return (
    <div className="pager">
      <PagingItem
        page={page}
        type='first'
        disable={page <= 1}
        onClick={() => {
          handlePaging(1)
        }}/>

      <PagingItem
        page={page}
        type='prev'
        disable={page - 1 <= 0}
        onClick={() => {
          handlePaging(page - 1)
        }}/>

      {
        page > showPager + 1 && <span>...</span>
      }
      {
        pageItems.map(item => item)
      }
      {
        page + showPager < totalPage && <span>...</span>
      }

      <PagingItem
        page={page}
        type='next'
        disable={page + 1 > totalPage}
        onClick={() => {
          handlePaging(page + 1)
        }}/>

      <PagingItem
        page={page}
        type='last'
        disable={page >= totalPage}
        onClick={() => {
          handlePaging(totalPage)
        }}/>

    </div>
  )
})

Pagination.displayName = 'Pagination'
export default Pagination
