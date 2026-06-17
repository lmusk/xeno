export const isRerollGrayOut = (updateDate: Date) => {
  let rerollLockTime = new Date(new Date(updateDate).setMinutes(new Date(updateDate).getMinutes() + 15));
  const now = new Date();

  if(rerollLockTime < now) {
    return false
  }
  return true
};