import {NFTDetail} from "@api/nftApi";
import React from "react";
import {useSelectedLanguage, useTranslation} from "next-export-i18n";
import {getCharmRarity} from "../../../../constants/CHARMRarity";
import {getDecimalNumber, getImgRare, getNumber} from "../../../../constants/utils";
import BuyAction from "@components/organisms/common/BuyAction";
import {getCharmParts} from "../../../../constants/CHARMParts";
import {Effect, SetEffect} from "../../../../api/nftApi";

export interface Props {
  nft: NFTDetail;
  loading?: boolean;
}

export default function NFTCharm({ nft }: Props) {
  const {t} = useTranslation();
  const {lang} = useSelectedLanguage()

  return <>
    <div className="marketplace-charm">
      <div id="marketplace-charm">
        <input type="hidden" id="anPageName" name="page" value="market-place-xenoxiang-xi-pc" />

        <div className="marketplace-charm-content-item">
          <div className="marketplace-charm-content-item__img-box">
            <p>{nft.serialId}</p>
            <img className="marketplace-charm-content-item__img-box--img" src={nft.localImageUri2}
                 alt="GENESIS-Ver2" />
            <h2 className="ttl">{lang === "ja" ? nft?.details?.charm?.nameJp : nft?.details?.charm?.nameEn}</h2>
          </div>
          <div className="marketplace-charm-content-item__buy-box">
            <div className="marketplace-charm-content-item__buy-box--border">
              <div className="marketplace-charm-content-item__buy-box--border--text-box">
                <p className="marketplace-charm-content-item__buy-box--border--text-box--busd point_txt">
                  <img className="point_icon" src="/img/frame-icon/icon_marketmoney.png" alt="" loading="lazy"/>
                  {getNumber(nft.sellingPrice)}.<span className="decimal-point">{getDecimalNumber(nft.sellingPrice)}</span>
                </p>
              </div>
              <BuyAction
                type="DETAIL"
                className="marketplace-charm-content-item__buy-box--border--button"
                buttonClassName="marketplace-charm-content-item__buy-box--border--button--buy"
                item={{
                  ownerUserId: nft.ownerUserId,
                  nftId: nft.id,
                  sellingPrice: nft.sellingPrice,
                  imageUri1: nft.localImageUri1,
                  imageUri2: nft.localImageUri2,
                  serialId: nft.serialId
                }} />
            </div>
          </div>
        </div>

        <div className="marketplace-charm-content">
          <div className="marketplace-charm-content__status">
            <div className="marketplace-charm-content__status--text-box">
              <p className="marketplace-charm-content__status--text-box--title">{t('mypageNFTCharm.status')}</p>

              <div className="flex-inner-row">
                <div className="marketplace-charm-content__status--text-box--max-cnt">
                  <p className="marketplace-charm-content__status--text-box--max-cnt--first">{t('mypageNFTCharm.part')}</p>
                  <p className="marketplace-charm-content__status--text-box--max-cnt--second">{getCharmParts(nft?.details?.charm?.parts.toString(), t)?.code}</p>
                </div>

                <div className="marketplace-charm-content__status--text-box--max-cnt">
                  <p className={`marketplace-charm-content__status--text-box--max-cnt--first`}>
                    {t("mypageNFTWeapon.rare")}
                  </p>
                  <p className="marketplace-charm-content__status--text-box--max-cnt--second">{getCharmRarity(nft?.details?.charm?.rarity).code}</p>
                </div>
              </div>

              <div className="marketplace-charm-content__status--text-box--max-cnt">
                <p className="marketplace-charm-content__status--text-box--max-cnt--first">{t('mypageNFTCharm.serial')}</p>
                <p className="marketplace-charm-content__status--text-box--max-cnt--second">{lang === "ja" ? nft?.details?.charm?.series?.nameJp : nft?.details?.charm.series.nameEn}</p>
              </div>
            </div>
          </div>

          <div className="skillbox">
            <h3 className="skillbox-ttl">{t('mypageNFTCharm.effects')}</h3>
            <ul className="skillbox-list-wrapper">
              {nft.details.charm.effects && nft.details.charm.effects.length > 0 && nft.details.charm.effects.map((item: Effect, index: any) => {
                return (
                  <li className={`skillbox-list ${(index + 1) > nft?.details?.charm.rarity && 'disable locked'}`} key={index}>
                    <div className="skill-ttl">
                      <div className="icon">
                        <img src={getImgRare(index)} alt="" loading="lazy"/>
                      </div>
                      <p className="name"> {lang === "ja" ? item.descriptionJp : item.descriptionEn}</p>
                    </div>
                  </li>)
              })}
            </ul>
          </div>

          {nft.details.charm.setEffects && nft.details.charm.setEffects.length > 0 && nft.details.charm.setEffects.map((item: SetEffect, index: any) => {
            return (
              <div className="skillbox" key={index}>
                <h3 className="skillbox-ttl">{lang === "ja" ? item.nameJp : item.nameEn}</h3>
                <div className="skillbox-list-wrapper">
                  <p className="txt" dangerouslySetInnerHTML={{__html: lang === "ja" ? item.descriptionJp : item.descriptionEn}}>
                  </p>
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </div>
  </>;
}
