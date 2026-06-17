export interface INFTARTRarity {
  id: number,
  code: string
}

export const NFTARTRarity = {
  None: {
    id: 0,
    code: "None"
  },
  NORMAL1: {
    id: 1,
    code: "COMMON"
  },
  RARE: {
    id: 2,
    code: "RARE"
  },
  NORMAL20: {
    id: 20,
    code: "COMMON"
  },
};
export const getNFTARTRarity = (index: number): INFTARTRarity => {
  if (index in [0]) return { id: index, code: ''}

  const item: any = Object.entries(NFTARTRarity)
    .find(([key, value]) => value.id === index)
  return item?.[1];
};
