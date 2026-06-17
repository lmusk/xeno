import { NFTDetail } from "@api/nftApi";
import { useSelectedLanguage, useTranslation } from "next-export-i18n";
import React, { useState } from "react";
import NFTExhibit from "../../../organisms/modal/NFTExhibit";
import NFTExhibitChange from "../../../organisms/modal/NFTExhibitChange";
import NFTExhibitCancel from "../../../organisms/modal/NFTExhibitCancel";
import { getWEAPONRarity } from "../../../../constants/WEAPONRarity";
import { getDecimalNumber, getImgRare, getNumber } from "../../../../constants/utils";
import NFTWithdraw from "@components/organisms/modal/NFTWithdraw";
import { getXENOClass } from "../../../../constants/XENOClass";
import { checkIsNftLocked } from "../../../../functions/isNftLocked";
import { useAppSelector } from "@hook/index";
import { selectCurrentUser } from "@redux/slices/userMeSlice";
import dayjs from "dayjs";
import { getExhibitionDate } from "../../../../functions/getExhibitionDate";

export interface Props {
  nft: NFTDetail;
  rate: number;
  loading?: boolean;
  onReload: () => void;
}

export default function MypageNFTWeapon({ nft, rate, onReload }: Props) {
  const { t } = useTranslation();
  const { lang } = useSelectedLanguage();
  const [modalShowWithdraw, setModalShowWithdraw] = useState(false);
  const [modalShowSell, setModalShowSell] = useState(false);
  const [modalShowCancel, setModalShowCancel] = useState(false);
  const [modalShowChange, setModalShowChange] = useState(false);
  const {data: user} = useAppSelector(selectCurrentUser);

  // NFTを購入してから指定した期間が経過したか確認する
  let isNftLocked = checkIsNftLocked(nft?.purchasedAt, false, user?.gxePartner)
  let isNftCreatedLocked = checkIsNftLocked(nft?.createdAt, true, user?.gxePartner)
  let exhibitFlag = false
  // 条件
  // and：ゲーム連携をしているか
  // and：出品禁止期間か or 出品許可対象か
  if(((!isNftLocked && !isNftCreatedLocked) || user?.exhibitControlFlag) && user?.gameUserId) {
    exhibitFlag = true
  }

  return <>
    <div className="nft_detail_page_wrap marketplace-weapon">
      <div id="marketplace-weapon">
        <input type="hidden" id="anPageName" name="page" value="market-place-xenoxiang-xi-pc" />

        <div className="marketplace-weapon-content-item">
          <div className="marketplace-weapon-content-item__img-box">
            <p>{nft?.serialId}</p>
            <img className="marketplace-weapon-content-item__img-box--img" src={nft.localImageUri2}
                 alt="GENESIS-Ver2" />
            <h2 className="ttl">{lang === "ja" ? nft.details.weapon.nameJp : nft.details.weapon.nameEn}</h2>
          </div>
          <div className="marketplace-weapon-content-item__buy-box">
            <div className="marketplace-weapon-content-item__buy-box--border">
              {(nft.status === "LISTING") &&
                <div className="marketplace-weapon-content-item__buy-box--border--text-box">
                  <p className="marketplace-weapon-content-item__buy-box--border--text-box--busd point_txt">
                    <img className="point_icon" src="/img/frame-icon/icon_marketmoney.png" alt="" loading="lazy" />
                    {getNumber(nft.sellingPrice)}.<span
                    className="decimal-point">{getDecimalNumber(nft.sellingPrice)}</span>
                  </p>
                </div>}
              {(nft.status === "OPEN" && nft.isNft && exhibitFlag) &&
              <>
                <div className="marketplace-weapon-content-item__buy-box--border--button NFT-direction-cnt">
                  <button className="NFT-direction-btn"
                          onClick={() => setModalShowSell(true)}>{t("mypageNFTWeapon.buttonSell")}</button>
                  <button className="NFT-direction-btn"
                          onClick={() => setModalShowWithdraw(true)}>{t("mypageNFTWeapon.buttonWithdraw")}</button>
                </div>
              </>}
              {(nft.status === "LISTING") && <>
                <div className="marketplace-weapon-content-item__buy-box--border--button NFT-direction-cnt">
                  <button className={`NFT-direction-btn${lang === "en" ? "-en" : ""} ${lang}`}
                          onClick={() => setModalShowCancel(true)}>{t("mypageNFTWeapon.buttonCancel")}</button>
                  <button className={`NFT-direction-btn${lang === "en" ? "-en" : ""} ${lang}`}
                          onClick={() => setModalShowChange(true)}>{t("mypageNFTCharm.buttonChangePrice")}</button>
                </div>
              </>}
              {(!nft.isNft || (nft.status !== "OPEN" && nft.status !== "LISTING") 
                || (nft.status !== "LISTING" && !exhibitFlag)) &&
                <button className="NFT-direction-btn"
                        style={{ background: "linear-gradient(180deg, #888e96 0%, #464c55 100%)" }}>
                  {t("mypageNFTCharm.no_exhibited")}
                </button>}
              {(nft.status === "OPEN" && nft.isNft && !exhibitFlag) &&
              <p className={`exhabit_time ${lang}`}><img src="/img/nft-box/icon_clock.png" alt="" loading="lazy"/>
              {lang === 'en'
                ? dayjs(getExhibitionDate(nft.purchasedAt, nft.createdAt, user?.gxePartner)).utc().format('Till MM/DD  HH:mm (UTC)')
                : dayjs(getExhibitionDate(nft.purchasedAt, nft.createdAt, user?.gxePartner)).format('MM/DD HH:mm (JST) 迄')}
              </p>}
            </div>
          </div>
        </div>

        <div className="marketplace-weapon-content">
          <div className="marketplace-weapon-content__status">
            <div className="marketplace-weapon-content__status--text-box">
              <p className="marketplace-weapon-content__status--text-box--title">{t("mypageNFTWeapon.status")}</p>

              <div className="flex-inner-row">
                <div className="marketplace-weapon-content__status--text-box--max-cnt">
                  <p
                    className={`marketplace-weapon-content__status--text-box--max-cnt--first ${getXENOClass(nft?.details?.weapon.class).icon}`}>
                  </p>
                  <p
                    className="marketplace-weapon-content__status--text-box--max-cnt--second">{getXENOClass(nft?.details?.weapon.class).code}</p>
                </div>
                <div className="marketplace-weapon-content__status--text-box--max-cnt">
                  <p className="marketplace-weapon-content__status--text-box--max-cnt--first">
                    {t("mypageNFTWeapon.rare")}
                  </p>
                  <p
                    className="marketplace-weapon-content__status--text-box--max-cnt--second">{getWEAPONRarity(nft?.details?.weapon.rarity).code}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="skillbox">
            <h3 className="skillbox-ttl">{t("mypageNFTWeapon.description")}</h3>
            <ul className="skillbox-list-wrapper">
              {nft.details.weapon.effects && nft.details.weapon.effects.length > 0
                && nft.details.weapon.effects.map((item: any, index: any) => {
                  return (
                    <li className={`skillbox-list ${(index + 1) != nft?.details?.weapon.rarity && "disable"}
                            ${(index + 1) > nft?.details?.weapon.rarity && "locked"}`} key={index}>
                      <div className="skill-ttl">
                        <div className="icon">
                          <img src={getImgRare(index)} alt="" loading="lazy" />
                        </div>
                        <p className={`name ${lang}`}>
                          {item && item.length > 0 && item.map((item1: any, index1: any) => {
                            return <>
                              {index1 > 0 && <br />}{lang === "ja" ? item1?.descriptionJp : item1?.descriptionEn}
                            </>;
                          })}
                        </p>

                      </div>
                    </li>
                  );
                })}
            </ul>
          </div>

        </div>
      </div>
    </div>

    <NFTWithdraw initShow={modalShowWithdraw}
                 onClose={() => {
                   setModalShowWithdraw(false);
                   onReload();
                 }}
                 item={{ nftId: nft.id, serialId: nft?.serialId, imageUri: nft.localImageUri2 }}
                 rate={rate} />

    <NFTExhibit initShow={modalShowSell} onClose={() => setModalShowSell(false)}
                item={{ nftId: nft.id, serialId: nft?.serialId, imageUri: nft.localImageUri2 }}
                rate={rate} />

    <NFTExhibitChange initShow={modalShowChange} onClose={() => setModalShowChange(false)}
                      item={{ nftId: nft.id, serialId: nft?.serialId, imageUri: nft.localImageUri2 }}
                      rate={rate} />
    <NFTExhibitCancel initShow={modalShowCancel} onClose={() => setModalShowCancel(false)}
                      item={{
                        sellingPrice: nft.sellingPrice,
                        nftId: nft.id,
                        serialId: nft?.serialId,
                        imageUri: nft.localImageUri2
                      }}
                      rate={rate} />
  </>;
}
