import { NFT_PARTNER_UNLOCK_DATE, NFT_UNLOCK_DATE } from "@constants/utils";

export const checkIsNftLocked = (_date: Date, hasCreated: Boolean, _isPartner: Boolean | undefined) => {
  let date = new Date(_date)
  let isNftLocked = true
  let unlockDay = new Date()

  // NFT付与時、出品2週間制限 対象日以降のみ 2023/6/12
  let startPeriod = new Date(2023, 5, 12, 18, 30)
  if(hasCreated && date < startPeriod) {
    return false
  }

  if(_isPartner) {
    unlockDay.setDate(unlockDay.getDate() - NFT_PARTNER_UNLOCK_DATE)
  } else {
    unlockDay.setDate(unlockDay.getDate() - NFT_UNLOCK_DATE)
  }
  if (date === null) {
    isNftLocked = false
  } else if( date < unlockDay) {
    isNftLocked = false
  }
  return isNftLocked
};