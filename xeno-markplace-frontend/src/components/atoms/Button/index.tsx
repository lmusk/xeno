import React, {memo} from "react"
import {Props} from "./type"

const Button = memo(
  ({type, size, label} : Props) => {
    return (
      <button>
        {label}
      </button>
    )
  }
)
Button.displayName = 'Button'
export default Button
