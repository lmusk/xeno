import {Props} from "./type"
import React from "react"

const PagingItem = ({children, type, disable = false, active = false, onClick}: Props) => {
  if (disable) onClick = () => {}
  const clsName = `pager__button ${active ? '--current' : ''} ${disable ? '--disable' : ''}`
  if (type === 'first') {
    return <a onClick={onClick} className={`${clsName} --prev --double`}/>
  }

  if (type === 'prev') {
    return <a onClick={onClick} className={`${clsName} --prev`}/>
  }

  if (type === 'next') {
    return <a onClick={onClick} className={`${clsName} --next`}/>
  }

  if (type === 'last') {
    return <a onClick={onClick} className={`${clsName} --next --double`}/>
  }
  return <a onClick={onClick} className={clsName}>{children}</a>
}

export default PagingItem
