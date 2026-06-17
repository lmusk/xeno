
export interface IXENOClass {
  id: number,
  code: string,
  icon: string
  iconOpenbox: string
}
export const XENOClass = {
  NONE: {
    id: 0,
    code: "NONE",
    icon: "",
    image: ""
  },
  SAMURAI: {
    id: 1,
    code: "SAMURAI",
    icon: "samurai-ico",
    iconOpenbox: "samurai-icon"
  },
  BREAKER: {
    id: 2,
    code: "BREAKER",
    icon: "breaker-ico",
    iconOpenbox: "breaker-icon"
  },
  GUARDIAN: {
    id: 3,
    code: "GUARDIAN",
    icon: "guardian-ico",
    iconOpenbox: "guardian-icon"
  },
  PSYCHIC: {
    id: 4,
    code: "PSYCHIC",
    icon: "psychic-ico",
    iconOpenbox: "psychic-icon"
  },
  NINJA: {
    id: 5,
    code: "NINJA",
    icon: "ninja-ico",
    iconOpenbox: "ninja-icon"
  },
  GRAPPLER: {
    id: 6,
    code: "GRAPPLER",
    icon: "grappler-ico",
    iconOpenbox: "grappler-icon"
  }
};
export const getXENOClass = (index: number): IXENOClass => {
  const item: any = Object.entries(XENOClass)
    .find(([key, value]) => value.id === index)
  return item?.[1];
};
