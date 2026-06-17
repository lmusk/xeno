export interface IXENORarity {
  id: number,
  code: string,
  icon: string,
  iconDetail?: string
}

export const XENORarity = {
  F2P: {
    id: 0,
    code: "F2P",
    icon: "",
    iconDetail: ""
  },
  Xeno: {
    id: 1,
    code: "Xeno",
    icon: "",
    iconDetail: ""
  },
  GENESIS_FIRST: {
    id: 11,
    code: "GENESIS",
    icon: "g1-ico-rarity",
    iconDetail: "g1-icon"

  },
  GENESIS_SECOND: {
    id: 12,
    code: "GENESIS",
    icon: "g2-ico-rarity",
    iconDetail: "g2-icon"

  },
  GENESIS_THERD: {
    id: 13,
    code: "GENESIS",
    icon: "g3-ico-rarity",
    iconDetail: "g3-icon"

  },
  GENESIS_FORTH: {
    id: 14,
    code: "GENESIS",
    icon: "g4-ico-rarity",
    iconDetail: "g4-icon"

  },
  GENESIS_FIFTH: {
    id: 15,
    code: "GENESIS",
    icon: "g5-ico-rarity",
    iconDetail: "g5-icon"

  },
  GENESIS_SPECIAL: {
    id: 20,
    code: "GENESIS",
    icon: "gS-ico-rarity",
    iconDetail: "gS-icon"
  },
  Xeno21: {
    id: 21,
    code: "Xeno21",
    icon: "",
    iconDetail: ""
  },
};
export const getXENORarity = (index: number): IXENORarity => {
  if(index === 21) index = 1
  // Checking indexes not values
  if (index in [0, 1]) return { id: index, code: '', icon: '', iconDetail: '' }

  const item: any = Object.entries(XENORarity)
    .find(([key, value]) => value.id === index)
  return item?.[1] || XENORarity.Xeno;
};

export const getXENORarityFromGPassiveUnit = (gPassiveUnit: any, collaboration: any): IXENORarity => {
  switch(gPassiveUnit) {
    case 1500: return XENORarity.GENESIS_FIFTH;
    case 2000: return XENORarity.GENESIS_FORTH;
    case 2500: return XENORarity.GENESIS_THERD;
    case 3000: return XENORarity.GENESIS_SECOND;
    case 5000: 
      if(collaboration === "GSS") return XENORarity.GENESIS_SPECIAL;
      else return XENORarity.GENESIS_FIRST;
  }
  return XENORarity.Xeno
};

export const getXENOGPassive = (index: number) => {
  let calcPassive = index / 1000
  if(Number.isNaN(calcPassive)) return 'EARN×'
  let str = 'EARN×' + calcPassive.toFixed(1)
  return str
}
