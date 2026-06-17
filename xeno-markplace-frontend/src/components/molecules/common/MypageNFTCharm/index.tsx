import { NFTDetail } from "@api/nftApi";
import { useSelectedLanguage, useTranslation } from "next-export-i18n";
import React, { useState } from "react";
import NFTExhibit from "../../../organisms/modal/NFTExhibit";
import NFTExhibitChange from "../../../organisms/modal/NFTExhibitChange";
import NFTExhibitCancel from "../../../organisms/modal/NFTExhibitCancel";
import { getCharmRarity } from "../../../../constants/CHARMRarity";
import { getDecimalNumber, getImgRare, getNumber } from "../../../../constants/utils";
import NFTWithdraw from "@components/organisms/modal/NFTWithdraw";
import { getCharmParts } from "../../../../constants/CHARMParts";
import { Effect, SetEffect } from "../../../../api/nftApi";
import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";
import { checkIsNftLocked } from "../../../../functions/isNftLocked";
import { selectCurrentUser } from "@redux/slices/userMeSlice";
import dayjs from "dayjs";
import { getExhibitionDate } from "../../../../functions/getExhibitionDate";

export interface Props {
  nft: NFTDetail;
  rate: number;
  loading?: boolean;
  onReload: () => void;
}

export default function MypageNFTCharm({ nft, rate, onReload }: Props) {
  const { t } = useTranslation();
  const lang = useAppSelector(selectLanguage);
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
    <div className="nft_detail_page_wrap marketplace-charm">
      <div id="marketplace-charm">
        <div className="marketplace-charm-content-item">
          <div className="marketplace-charm-content-item__img-box">
            <p>{nft.serialId}</p>
            <img className="marketplace-charm-content-item__img-box--img" src={nft.localImageUri2}
                 alt="GENESIS-Ver2" />
            <h2 className="ttl">{lang === "ja" ? nft?.details?.charm?.nameJp : nft?.details?.charm?.nameEn}</h2>
          </div>
          <div className="marketplace-charm-content-item__buy-box">
            <div className="marketplace-charm-content-item__buy-box--border">
              {(nft.status === "LISTING") &&
                <div className="marketplace-charm-content-item__buy-box--border--text-box NFT-buy-box">
                  <p className="marketplace-charm-content-item__buy-box--border--text-box--busd point_txt">
                    <img className="point_icon" src="/img/frame-icon/icon_marketmoney.png" alt="" loading="lazy" />
                    {getNumber(nft.sellingPrice)}.<span
                    className="decimal-point">{getDecimalNumber(nft.sellingPrice)}</span>
                  </p>
                </div>}
              {(nft.status === "OPEN" && nft.isNft && exhibitFlag) &&
              <>
                <div className="marketplace-charm-content-item__buy-box--border--button NFT-direction-cnt">
                  <button className="NFT-direction-btn"
                          onClick={() => setModalShowSell(true)}>{t("mypageNFTCharm.buttonSell")}</button>
                  <button className="NFT-direction-btn"
                          onClick={() => setModalShowWithdraw(true)}>{t("mypageNFTCharm.buttonWithdraw")}</button>
                </div>
              </>}
              {(nft.status === "LISTING") && <>
                <div className="marketplace-charm-content-item__buy-box--border--button NFT-direction-cnt">
                  <button className={`NFT-direction-btn${lang === "en" ? "-en" : ""} ${lang}`}
                          onClick={() => setModalShowCancel(true)}>{t("mypageNFTCharm.buttonCancel")}</button>
                  <button className={`NFT-direction-btn${lang === "en" ? "-en" : ""} ${lang}`}
                          onClick={() => setModalShowChange(true)}>{t("mypageNFTCharm.buttonChangePrice")}</button>
                </div>
              </>}
              {(!nft.isNft || (nft.status !== "OPEN" && nft.status !== "LISTING") 
                || (nft.status !== "LISTING" && !exhibitFlag)) &&
                <div className="marketplace-charm-content-item__buy-box--border--button NFT-direction-cnt">
                  <button className="NFT-direction-btn"
                          style={{ background: "linear-gradient(180deg, #888e96 0%, #464c55 100%)" }}>
                    {t("mypageNFTCharm.no_exhibited")}
                  </button>
                </div>}
                {(nft.status === "OPEN" && nft.isNft && !exhibitFlag) &&
              <p className={`exhabit_time ${lang}`}><img src="/img/nft-box/icon_clock.png" alt="" loading="lazy"/>
              {lang === 'en'
                ? dayjs(getExhibitionDate(nft.purchasedAt, nft.createdAt, user?.gxePartner)).utc().format('Till MM/DD  HH:mm (UTC)')
                : dayjs(getExhibitionDate(nft.purchasedAt, nft.createdAt, user?.gxePartner)).format('MM/DD HH:mm (JST) 迄')}
              </p>}
            </div>
          </div>
        </div>

        <div className="marketplace-charm-content">
          <div className="marketplace-charm-content__status">
            <div className="marketplace-charm-content__status--text-box">
              <p className="marketplace-charm-content__status--text-box--title">{t("mypageNFTCharm.status")}</p>

              <div className="flex-inner-row">
                <div className="marketplace-charm-content__status--text-box--max-cnt">
                  <p
                    className="marketplace-charm-content__status--text-box--max-cnt--first">{t("mypageNFTCharm.part")}</p>
                  <p
                    className="marketplace-charm-content__status--text-box--max-cnt--second">{getCharmParts(nft?.details?.charm?.parts.toString(), t)?.code}</p>
                </div>

                <div className="marketplace-charm-content__status--text-box--max-cnt">
                  <p
                    className="marketplace-charm-content__status--text-box--max-cnt--first">{t("mypageNFTCharm.rare")}</p>
                  <p
                    className="marketplace-charm-content__status--text-box--max-cnt--second">{getCharmRarity(nft?.details?.charm?.rarity).code}</p>
                </div>
              </div>

              <div className="marketplace-charm-content__status--text-box--max-cnt">
                <p
                  className="marketplace-charm-content__status--text-box--max-cnt--first">{t("mypageNFTCharm.serial")}</p>
                <p
                  className="marketplace-charm-content__status--text-box--max-cnt--second">{lang === "ja" ? nft?.details?.charm?.series?.nameJp : nft?.details?.charm.series.nameEn}</p>
              </div>
            </div>
          </div>

          <div className="skillbox">
            <h3 className="skillbox-ttl">{t("mypageNFTCharm.effects")}</h3>
            <ul className="skillbox-list-wrapper">
              {nft.details.charm.effects && nft.details.charm.effects.length > 0 && nft.details.charm.effects.map((item: Effect, index: any) => {
                return (
                  <li className={`skillbox-list ${(index + 1) > nft?.details?.charm.rarity && "disable locked"}`}
                      key={index}>
                    <div className="skill-ttl">
                      <div className="icon">
                        <img src={getImgRare(index)} alt="" loading="lazy" />
                      </div>
                      <p className="name"> {lang === "ja" ? item.descriptionJp : item.descriptionEn}</p>
                    </div>
                  </li>);
              })}
            </ul>
          </div>

          {nft.details.charm.setEffects && nft.details.charm.setEffects.length > 0 && nft.details.charm.setEffects.map((item: SetEffect, index: any) => {
            return (
              <div className="skillbox" key={index}>
                <h3 className="skillbox-ttl">{lang === "ja" ? item.nameJp : item.nameEn}</h3>
                <div className="skillbox-list-wrapper">
                  <p className="txt"
                     dangerouslySetInnerHTML={{ __html: lang === "ja" ? item.descriptionJp : item.descriptionEn }}>
                  </p>
                </div>
              </div>
            );
          })}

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
                item={{ nftId: nft.id, serialId: nft.serialId, imageUri: nft.localImageUri2 }}
                rate={rate} />

    <NFTExhibitChange initShow={modalShowChange} onClose={() => setModalShowChange(false)}
                      item={{ nftId: nft.id, serialId: nft.serialId, imageUri: nft.localImageUri2 }}
                      rate={rate} />
    <NFTExhibitCancel initShow={modalShowCancel} onClose={() => setModalShowCancel(false)}
                      item={{
                        sellingPrice: nft.sellingPrice,
                        nftId: nft.id,
                        serialId: nft.serialId,
                        imageUri: nft.localImageUri2
                      }}
                      rate={rate} />
  </>;
}
