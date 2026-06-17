import { NFT_PARTNER_UNLOCK_DATE, NFT_UNLOCK_DATE } from "@constants/utils";

export const getExhibitionDate = (_purchasedAt: Date, _createdAt: Date, _isPartner: Boolean | undefined) => {
  
  let createdDate;
  if(_createdAt !== null){
    let date = new Date(_createdAt)

    // NFT付与時、出品2週間制限 対象日以降のみ 2023/6/12
    let startPeriod = new Date(2023, 5, 12, 18, 30)
    if(date < startPeriod) {
        createdDate = date
    }else{
        if(_isPartner)
            date.setDate(date.getDate() + NFT_PARTNER_UNLOCK_DATE)
        else
            date.setDate(date.getDate() + NFT_UNLOCK_DATE)
        createdDate = date
    }
 }else createdDate = new Date();

  let purchasedDate;
  if(_purchasedAt !== null){
    let date1 = new Date(_purchasedAt)
    if(_isPartner)
        date1.setDate(date1.getDate() + NFT_PARTNER_UNLOCK_DATE)
    else
        date1.setDate(date1.getDate() + NFT_UNLOCK_DATE)
    purchasedDate = date1  
  } else purchasedDate = new Date();

  if(createdDate < purchasedDate) return  purchasedDate
  return createdDate
};