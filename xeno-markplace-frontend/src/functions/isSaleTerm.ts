import { NFTBoxSale, SaleTerm } from "@constants/NFTBoxSale";

export const getBoxSaleTerm = () => {
  for(let key in NFTBoxSale) {
    let now = new Date(new Date().toLocaleString('ja-JP', {
      timeZone: 'Asia/Tokyo',
    }));
    var start = new Date(NFTBoxSale[key].startDate);
    var end = new Date(NFTBoxSale[key].endDate);
    if (end >= now && now >= start) {
      return NFTBoxSale[key]
    }
  }
  return null;
};

export const getSaleTerm = () => {
  for(let key in SaleTerm) {
    let now = new Date(new Date().toLocaleString('ja-JP', {
      timeZone: 'Asia/Tokyo',
    }));
    var start = new Date(SaleTerm[key].startDate);
    var end = new Date(SaleTerm[key].endDate);
    if (end >= now && now >= start) {
      return SaleTerm[key]
    }
  }
  return null;
};