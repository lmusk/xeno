export interface ICHARMParts {
  id: string,
  code: string
}
export function CHARMParts(t: any) {
  return {
    ALL: {
      id: '0',
      code: "ALL"
    },
    Bracelet: {
      id: '1',
      code: t('filter.necklace')
    },
    Necklace: {
      id: '2',
      code: t('filter.bracelet')
    },
    Earrings: {
      id: '3',
      code: t('filter.earrings')
    }
  };
}
export const getCharmParts = (index: string, t: any): ICHARMParts => {
  if (index in [0]) return { id: index, code: ''}

  const item: any = Object.entries(CHARMParts(t))
    .find(([key, value]) => value.id === index)
  return item?.[1];
};
