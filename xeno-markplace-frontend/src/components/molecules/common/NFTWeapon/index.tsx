import { NFTDetail } from "@api/nftApi";
import React from "react";
import { useSelectedLanguage, useTranslation } from "next-export-i18n";
import { getWEAPONRarity } from "../../../../constants/WEAPONRarity";
import { getDecimalNumber, getImgRare, getNumber } from "../../../../constants/utils";
import BuyAction from "@components/organisms/common/BuyAction";
import { Effect } from "../../../../api/nftApi";
import { getXENOClass } from "../../../../constants/XENOClass";

export interface Props {
  nft: NFTDetail;
  loading?: boolean;
}

export default function NFTWeapon({ nft }: Props) {
  const { t } = useTranslation();
  const { lang } = useSelectedLanguage();

  return <>
    <div className="marketplace-weapon">
      <div id="marketplace-weapon">
        <input type="hidden" id="anPageName" name="page" value="market-place-xenoxiang-xi-pc" />

        <div className="marketplace-weapon-content-item">
          <div className="marketplace-weapon-content-item__img-box">
            {nft?.serialId}
            <img className="marketplace-weapon-content-item__img-box--img" src={nft.localImageUri2}
                 alt="GENESIS-Ver2" />
            <h2 className="ttl">{lang === "ja" ? nft.details.weapon.nameJp : nft.details.weapon.nameEn}</h2>
          </div>
          <div className="marketplace-weapon-content-item__buy-box">
            <div className="marketplace-weapon-content-item__buy-box--border">
              <div className="marketplace-weapon-content-item__buy-box--border--text-box">
                <p className="marketplace-weapon-content-item__buy-box--border--text-box--busd point_txt">
                  <img className="point_icon" src="/img/frame-icon/icon_marketmoney.png" alt="" loading="lazy" />
                  {getNumber(nft.sellingPrice)}.<span
                  className="decimal-point">{getDecimalNumber(nft.sellingPrice)}</span>
                </p>
              </div>
              <BuyAction
                type="DETAIL"
                className="marketplace-weapon-content-item__buy-box--border--button"
                buttonClassName="marketplace-weapon-content-item__buy-box--border--button--buy"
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
            <h3 className="skillbox-ttl">{t('mypageNFTWeapon.description')}</h3>
            <ul className="skillbox-list-wrapper">
              {nft.details.weapon.effects && nft.details.weapon.effects.length > 0
              && nft.details.weapon.effects.map((item: any, index:any) => {
                return (
                  <li className={`skillbox-list ${(index + 1) != nft?.details?.weapon.rarity && 'disable'}
                            ${(index + 1) > nft?.details?.weapon.rarity && 'locked'}`} key={index}>
                    <div className="skill-ttl">
                      <div className="icon">
                        <img src={getImgRare(index)} alt="" loading="lazy"/>
                      </div>
                      <p className={`name ${lang}`}>
                        {item && item.length > 0 && item.map((item1: any, index1:any) => {
                          return <>
                            {index1 > 0 && <br/>}{lang === "ja" ? item1?.descriptionJp : item1?.descriptionEn}
                          </>
                        })}
                      </p>

                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </>;
}
