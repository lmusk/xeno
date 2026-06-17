import React, {memo} from "react"
import {Props} from "./type"

const formatDateTime = (dateTime: string) : string => {
  const date = new Date(Date.parse(dateTime))
  const month = padWithLeadingZeros(date.getMonth()+1, 2)
  const day = padWithLeadingZeros(date.getDate(), 2)
  const hour = padWithLeadingZeros(date.getHours(), 2)
  const minute = padWithLeadingZeros(date.getMinutes(), 2)
  return `${date.getFullYear()}.${month}.${day} ${hour}:${minute}`
}

const padWithLeadingZeros = (num: number, totalLength: number): string => {
  return String(num).padStart(totalLength, '0')
}

const DateTime = memo(
  ({date} : Props) => {
    return (
      <>
        {formatDateTime(date)}
      </>
    )
  }
)
DateTime.displayName = 'DateTime'
export default DateTime
