import {NFTDetail} from "@api/nftApi";
import React from "react";
import {getDecimalNumber, getNumber} from "../../../../constants/utils";
import BuyAction from "@components/organisms/common/BuyAction";
import {useTranslation} from "next-export-i18n";
import {getNFTARTRarity} from "../../../../constants/NFTARTRarity";
import {getNFTARTColor} from "../../../../constants/NFTARTColor";

export interface Props {
  nft: NFTDetail;
  loading?: boolean;
}

export default function NFTArt({ nft }: Props) {
  const {t} = useTranslation();
  return <>
    <div className="marketplace-nftart">
      <div id="marketplace-nftart">

        <div className="marketplace-nftart-content-item">
          <div className="marketplace-nftart-content-item__img-box">
            <p>{nft?.serialId}</p>
            <img className="marketplace-nftart-content-item__img-box--img" src={nft.localImageUri2}
                 alt="GENESIS-Ver2" />
            <h2 className="ttl">{nft?.name} NFT-ART</h2>
          </div>
          <div className="marketplace-nftart-content-item__buy-box">
            <div className="marketplace-nftart-content-item__buy-box--border">
              <div className="marketplace-nftart-content-item__buy-box--border--text-box">
                <p className="marketplace-nftart-content-item__buy-box--border--text-box--busd point_txt">
                  <img className="point_icon" src="/img/frame-icon/icon_marketmoney.png" alt="" loading="lazy"/>
                  {getNumber(nft.sellingPrice)}.<span className="decimal-point">{getDecimalNumber(nft.sellingPrice)}</span>
                </p>
              </div>
              <BuyAction
                type="DETAIL"
                className="marketplace-nftart-content-item__buy-box--border--button"
                buttonClassName="marketplace-nftart-content-item__buy-box--border--button--buy"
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

        <div className="marketplace-nftart-content">
          <div className="marketplace-nftart-content__status">

            <div className="marketplace-nftart-content__status--text-box">
              <p className="marketplace-nftart-content__status--text-box--title">{t('mypageNFTArt.title')}</p>

              <div className="flex-inner-row">
                <div className="marketplace-nftart-content__status--text-box--max-cnt">
                  <p className="marketplace-nftart-content__status--text-box--max-cnt--first">{t('mypageNFTArt.RARE')}</p>
                  <p className="marketplace-nftart-content__status--text-box--max-cnt--first">{getNFTARTRarity(nft?.details?.art?.rarity).code}</p>
                </div>

                <div className="marketplace-nftart-content__status--text-box--max-cnt">
                  <p className="marketplace-nftart-content__status--text-box--max-cnt--first">{t('mypageNFTArt.FACE')}</p>
                  <p className="marketplace-nftart-content__status--text-box--max-cnt--second">{getNFTARTColor(nft?.details?.art?.face).code}</p>
                </div>
              </div>

              <div className="flex-inner-row">
                <div className="marketplace-nftart-content__status--text-box--max-cnt">
                  <p className="marketplace-nftart-content__status--text-box--max-cnt--first">{t('mypageNFTArt.EYE')}</p>
                  <p className="marketplace-nftart-content__status--text-box--max-cnt--second">{getNFTARTColor(nft?.details?.art?.eye).code}</p>
                </div>

                <div className="marketplace-nftart-content__status--text-box--max-cnt">
                  <p className="marketplace-nftart-content__status--text-box--max-cnt--first">{t('mypageNFTArt.HEAD')}</p>
                  <p className="marketplace-nftart-content__status--text-box--max-cnt--second">{getNFTARTColor(nft?.details?.art?.head).code}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </>;
}
