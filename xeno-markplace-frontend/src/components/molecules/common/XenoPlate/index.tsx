import React, { ForwardedRef, useEffect, useState } from "react";
import { useTranslation } from "next-export-i18n";
import { imgSkillUrl, imgPassiveUrl, XENONFTHardCodes } from "@constants/utils";
import Link from "next/link";
import BuyAction from "@components/organisms/common/BuyAction";
import { useAppSelector } from "../../../../hook";
import { selectAuthToken } from "../../../../redux/slices/authSlice";
import { selectCurrentUser } from "../../../../redux/slices/userMeSlice";
import { getDecimalNumber, getNumber } from "../../../../constants/utils";
import { isRerollGrayOut } from "../../../../functions/isRerollGrayOut";

export interface Props {
  item: {
    name: string
    ownerUserId: string
    nftId: number
    serialId: string
    rarity: string
    rarityIcon: string
    class: string
    classIcon: string
    level: number
    earn: number
    earnLv: number
    potential: number
    sellingPrice: number
    imageUri1: string,
    imageUri2: string,
    passiveSkill1Id: number
    passiveSkill2Id: number
    specialCardId: number
    specialLevel: number
    getToken: number
    tokenLimit: number
    passiveLevel1: number
    passiveLevel2: number,
    gPassiveUnit: number,
    passiveRerollCount: number,
    updatedAt: Date
  };
}

export default React.forwardRef(function XenoPlate({ item }: Props, ref: ForwardedRef<HTMLDivElement>) {
  const { t } = useTranslation();
  const isConnected = !!useAppSelector(selectAuthToken);
  const currentUser = useAppSelector(selectCurrentUser);

  return <div ref={ref} className={["xeno-plate", `guardian-card`].join(" ")}>
    <Link href={(isConnected && currentUser && currentUser.data && currentUser.data.id === item.ownerUserId)
      ? `/profile/inventory/item/${item.nftId}` : `/market/item/${item.nftId}`} className="plate-row">
      <img src={item.imageUri2} className="plate-image" />
    </Link>
    <div className="plate-content">
      <div className="plate-row">
        <div className="plate-cell">
          <div className={`ico-class ${item.classIcon}`}></div>
          <p>{item.class}</p>
        </div>
        {(!XENONFTHardCodes.includes(item.name) && (item.rarity != "Xeno"))&& <div className="plate-cell">
          <div className={`ico-rarity ${item.rarityIcon}`}></div>
          <p>{item.rarity}</p>
        </div>}
      </div>
      <div className="plate-row">
        <div className="plate-cell plate-cell-min">
          <h3>Lv.</h3>
          <p>{item.level}</p>
        </div>
        <div className="plate-cell plate-cell-long">
          <h3>EARN Lv.</h3>
          <p>{item.earnLv}({item.earn})</p>
        </div>
      </div>
      <div className="plate-row gauge-line">
        <div className="plate-gauge" style={{ maxWidth: '100%', width: `${item.tokenLimit - item.getToken < 0 ? '100' : ((item.tokenLimit - item.getToken) / item.tokenLimit * 100)}%` }}>
          <div className="ico-gauge">
            <img src="/img/charge_icon.png" alt="" />
          </div>
        </div>
        <p className="gauge-num">{item.tokenLimit - item.getToken}/{item.tokenLimit}</p>
      </div>
    </div>
    <div className="plate-buy">
      {!isRerollGrayOut(item.updatedAt) &&
      <div className="plate-row plate-buypoint-row">
        <div className="plate-cell cell-none-border">
          <p className="point_txt">
            <img className="point_icon" src="/img/frame-icon/icon_marketmoney.png" alt=""
              loading="lazy" />
            {getNumber(item.sellingPrice)}.<span className="decimal-point">{getDecimalNumber(item.sellingPrice)}</span>
          </p>
        </div>
        <BuyAction item={item} />
      </div>}
      {isRerollGrayOut(item.updatedAt) && <div className="reroll-lock">{t("xenoPlate.reroll-lock-notice")}</div>}
    </div>
    <div className="plate-header">
      <p>{item.serialId}</p>
    </div>
    <div className="plate-footer">
      {/* <div className="ico-info"></div> */}
    </div>
    <div className="plate-stats">
      <div className="plate-stats-right">
        <div className="plate-skill">
          <img src={imgSkillUrl(item.specialCardId)} className="ico-skill" />
          <p>Lv.{item.specialLevel}</p>
        </div>
        {/* TODO：リロール機能が未確定のため非表示 */}
        {/* <div className={`plate-skill ${isRerollGrayOut(item.updatedAt) && 'reroll_active'}`}> */}
        <div className="plate-skill">
          <div className="reroll_img_wrap">
            <img src="/img/arrows-rotate-solid.png" alt="" />
          </div>
          <img src={imgPassiveUrl(item.passiveSkill1Id)} className="ico-skill" />
          <p>Lv.{item.passiveLevel1}</p>
        </div>
        {/* TODO：リロール機能が未確定のため非表示 */}
        {/* <div className={`plate-skill ${isRerollGrayOut(item.updatedAt) && 'reroll_active'}`}> */}
        <div className="plate-skill">
          <div className="reroll_img_wrap">
            <img src="/img/arrows-rotate-solid.png" alt="" />
          </div>
          <img src={imgPassiveUrl(item.passiveSkill2Id)} className="ico-skill" />
          <p>Lv.{item.passiveLevel2}</p>
        </div>
        <div className="plate-cycle">
          <div className="ico-cycle"></div>
          {/* TODO：リロール機能が未確定のため非表示 */}
          {/* <div className={`plate-number ${isRerollGrayOut(item.updatedAt) && 'opacity'}`}>{item.passiveRerollCount}</div> */}
          <div className="plate-number">{item.passiveRerollCount}</div>
        </div>
      </div>
    </div>
  </div>;
  ;
});
