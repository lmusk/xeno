import React, {ForwardedRef} from "react";
import {useTranslation} from "next-export-i18n";
import {useRouter} from "next/router";
import BuyAction from "@components/organisms/common/BuyAction";
import {useAppSelector} from "../../../../hook";
import {selectAuthToken} from "../../../../redux/slices/authSlice";
import {selectCurrentUser} from "../../../../redux/slices/userMeSlice";
import {getDecimalNumber, getNumber} from "../../../../constants/utils";

export interface Props {
  item: {
    ownerUserId: string
    nftId: number
    serialId: string
    name: string
    rarity: string
    parts: string
    sellingPrice: number
    imageUri1: string,
    imageUri2: string,
    series: string
  };
}

export default React.forwardRef(function CharmPlate({item}: Props, ref: ForwardedRef<HTMLDivElement>) {
  const router = useRouter();
  const isConnected = !!useAppSelector(selectAuthToken);
  const currentUser = useAppSelector(selectCurrentUser);
  const {t} = useTranslation();

  return <div ref={ref} className="xeno-plate item-card">
    <div className="plate-header">
      <p>{item.serialId}</p>
    </div>
    <div className="plate-row"
         onClick={() => (isConnected && currentUser && currentUser.data && currentUser.data.id === item.ownerUserId)
           ? router.push(`/profile/inventory/item/${item.nftId}`) : router.push(`/market/item/${item.nftId}`)}>
      <img src={item.imageUri2} className="plate-image"/>
    </div>
    <div className="plate-content">
      <div className="plate-row">
        <div className="plate-cell plate-max-center">
          <h3>{item.name}</h3>
        </div>
      </div>
      <div className="plate-row">
        <div className="plate-cell plate-max-center">
          {item.rarity && <h4>{item.rarity}</h4>}
        </div>
      </div>
      <div className="plate-row">
        <div className="plate-cell">
          <h3>{t("marketPlace.parts")}</h3>
          <p>{item.parts}</p>
        </div>
        <div className="plate-cell">
          <h3>{t("marketPlace.series")}</h3>
          <p>{item.series}</p>
        </div>
      </div>
    </div>
    <div className="plate-buy">
      <div className="plate-row plate-buypoint-row">
        <div className="plate-cell cell-none-border">
          <p className="point_txt">
            <img className="point_icon" src="/img/frame-icon/icon_marketmoney.png" alt=""
                 loading="lazy"/>
            {getNumber(item.sellingPrice)}.<span className="decimal-point">{getDecimalNumber(item.sellingPrice)}</span>
          </p>
        </div>
        <BuyAction item={item}/>
      </div>
    </div>
  </div>;
});
