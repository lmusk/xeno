export interface INFTARTColor {
  id: number,
  code: string
}

export const NFTARTColor = {
  None: {
    id: 0,
    code: "None"
  },
  PURPLE: {
    id: 1 ,
    code: "PURPLE"
  },
  BLUE: {
    id: 2,
    code: "BLUE"
  },
  RED: {
    id: 3,
    code: "RED"
  },
  GREEN: {
    id: 4 ,
    code: "GREEN"
  },
  PINK: {
    id: 5,
    code: "PINK"
  },
  GRAY: {
    id: 6,
    code: "GRAY"
  },
  YELLOW: {
    id: 7,
    code: "YELLOW"
  },
  BLACK: {
    id: 8,
    code: "BLACK"
  },
  WHITE: {
    id: 9,
    code: "WHITE"
  },
  ORANGE: {
    id: 10,
    code: "ORANGE"
  }
};
export const getNFTARTColor = (index: number): INFTARTColor => {
  if (index in [0]) return { id: index, code: ''}

  const item: any = Object.entries(NFTARTColor)
    .find(([key, value]) => value.id === index)
  return item?.[1];
};
