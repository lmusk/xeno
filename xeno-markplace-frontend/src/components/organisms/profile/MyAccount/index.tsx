import {useAppDispatch, useAppSelector} from "@hook/index";
import UserInfo from "@components/molecules/profile/UserInfo";
import {getCardList, selectCurrentUser, selectPaymentCard} from "@redux/slices/userMeSlice";
import { useEffect, useMemo } from "react";

const Index = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getCardList());
  }, []);
  
  const authUser = useAppSelector(selectCurrentUser)
  const paymentCard = useAppSelector(selectPaymentCard)
  const hasPaymentCard = useMemo(() => {
    return (paymentCard.data?.filter(c => !!c.cardId).length || 0) > 0
  }, [paymentCard])

  return <>
    <UserInfo data={{
      isPartner:  authUser.data?.gxePartner || false,
      username: authUser.data?.name || "",
      email: authUser.data?.email || "",
      walletAddress: authUser.data?.walletAddress || "",
      userId: authUser.data?.id,
      hasPaymentCard
    }}></UserInfo>
  </>
}

export default Index
