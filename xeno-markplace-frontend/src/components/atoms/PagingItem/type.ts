export type ItemType = "number" | "next" | "prev" | "first" | "last"

export interface Props {
  page: number

  type: ItemType

  disable?: boolean

  active?: boolean

  children?: any

  onClick: () => void
}
