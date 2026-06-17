export interface IWEAPONRarity {
  id: number,
  code: string,
  icon: string
}

export const WEAPONRarity = {
  None: {
    id: 0,
    code: "None",
    icon: ""
  },
  Common: {
    id: 1,
    code: "Common",
    icon: "common-ico"
  },
  Uncommon: {
    id: 2,
    code: "Uncommon",
    icon: "uncommon-ico"
  },
  RARE: {
    id: 3,
    code: "RARE",
    icon: "rare-ico"
  },
  EPIC: {
    id: 4,
    code: "EPIC",
    icon: "epic-ico"
  },
  Legendary: {
    id: 5,
    code: "Legendary",
    icon: "legend-ico"
  },
  MYSTIC: {
    id: 6,
    code: "MYSTIC",
    icon: "mystic-ico"
  }
};
export const getWEAPONRarity = (index: number): IWEAPONRarity => {
  if (index in [0]) return { id: index, code: '', icon: ''}

  const item: any = Object.entries(WEAPONRarity)
    .find(([key, value]) => value.id === index)
  return item?.[1];
};
