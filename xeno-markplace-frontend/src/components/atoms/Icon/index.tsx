import React, {memo} from "react";
import {Props} from "./type"

const Icon = ({type}: Props) => {
  let data = null
  switch (type) {
    case "detail":
      data = "/img/parts/icon/detail.svg"
      break
    case "lock":
      data = "/img/parts/icon/lock.svg"
      break
    case "pencil":
      data = "/img/parts/icon/pencil.svg"
      break
    default:
      return (<object></object>)
  }

  return (<object data={data} type="image/svg+xml"/>)
}
export default memo(Icon)
