import {useTranslation} from "next-export-i18n";
import {useAppDispatch, useAppSelector} from "@hook/index";
import {selectAuthToken, selectLanguage} from "@redux/slices/authSlice";
import React, {useState} from "react";
import {selectCurrentUser} from "@redux/slices/userMeSlice";
import {useRouter} from "next/router";
import BuyConfirm from "@components/organisms/modal/BuyConfirm";
import {closeAppModal, openAppModal} from "@redux/slices/modalSlice";
import EntryStep from "@components/organisms/modal/EntryModal";
import SuccessDetailBuy from "@components/organisms/common/SuccessDetailBuy";
import SuccessListBuy from "@components/organisms/common/SuccessListBuy";

export interface Props {
  type?: "LIST" | "DETAIL";
  className?: string;
  buttonClassName?: string;
  item: {
    ownerUserId: string
    nftId: number
    sellingPrice: number
    imageUri1: string
    imageUri2: string
    serialId: string
  };
}

const BuyAction = ({ item, type = "LIST", className = "", buttonClassName = "" }: Props) => {
  const [showBuy, setShowBuy] = useState<boolean>(false);
  const { t } = useTranslation();
  const language = useAppSelector(selectLanguage);
  const isConnected = !!useAppSelector(selectAuthToken);
  const currentUser = useAppSelector(selectCurrentUser);
  const router = useRouter();
  const dispatch = useAppDispatch();
  if (type === "DETAIL") {
    return (
      <div className={className}>
        {isConnected && currentUser && currentUser.data && currentUser.data.id === item.ownerUserId ?
          <button onClick={() => router.push(`/profile/inventory/item/${item.nftId}`)}
                  className={buttonClassName}>{t("xenoPlate.update")}
          </button>
          : <>
            <button onClick={() => {
              if (isConnected) {
                setShowBuy(true);
              } else {
                dispatch(openAppModal({
                  children: <EntryStep onClose={() => dispatch(closeAppModal())} />,
                  requestOpen: "BuyAction",
                  classWrapper: "login-out"
                }));
              }
            }} className={buttonClassName}>{t("mypageNFTCharacter.buttonBuy")}
            </button>
            {isConnected && <BuyConfirm
              initValue={showBuy}
              item={{
                nftId: item.nftId,
                sellingPrice: item.sellingPrice,
                imageUri: item.imageUri2,
                serialId: item.serialId
              }}
              onSuccess={() => {
                dispatch(openAppModal({
                  children: <SuccessDetailBuy onTop={() => router.push("/")}
                                              onMyPage={() => router.push("/profile/dashboard")}/>,
                  requestOpen: "BuyAction",
                  classWrapper: "login-out"
                }));
              }}
              onClose={() => {
                setShowBuy(false);
              }} />
            }
          </>}
      </div>
    );
  }

  return (
    <>
      {isConnected && currentUser && currentUser.data && currentUser.data.id === item.ownerUserId ?
        <div className="btn-buy"
             onClick={() => router.push(`/profile/inventory/item/${item.nftId}`)}>{t("xenoPlate.update")}</div>
        : <>
          <div className="btn-buy" onClick={() => {
            if (isConnected) {
              setShowBuy(true);
            } else {
              dispatch(openAppModal({
                children: <EntryStep onClose={() => dispatch(closeAppModal())} />,
                requestOpen: "BuyAction",
                classWrapper: "login-out"
              }));
            }
          }}>{t("xenoPlate.buy")}</div>
          {isConnected && <BuyConfirm
            initValue={showBuy}
            item={{
              nftId: item.nftId,
              sellingPrice: item.sellingPrice,
              imageUri: item.imageUri2,
              serialId: item.serialId
            }}
            onSuccess={() => {
              dispatch(openAppModal({
                children: <SuccessListBuy onClose={() => router.reload()}
                                            onMyPage={() => router.push("/profile/dashboard")}/>,
                requestOpen: "BuyAction",
                classWrapper: "login-out"
              }));
            }}
            onClose={() => {
              setShowBuy(false);
            }} />
          }
        </>}
    </>
  );
};

export default BuyAction;
