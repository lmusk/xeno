import {NFTDetail} from "@api/nftApi";
import {useSelectedLanguage, useTranslation} from "next-export-i18n";
import React, {useState} from "react";
import NFTExhibit from "../../../organisms/modal/NFTExhibit";
import NFTExhibitChange from "../../../organisms/modal/NFTExhibitChange";
import NFTExhibitCancel from "../../../organisms/modal/NFTExhibitCancel";
import {getDecimalNumber, getNumber} from "../../../../constants/utils";
import {getNFTARTRarity} from "../../../../constants/NFTARTRarity";
import {getNFTARTColor} from "../../../../constants/NFTARTColor";
import NFTWithdraw from "@components/organisms/modal/NFTWithdraw";
import { checkIsNftLocked } from "../../../../functions/isNftLocked";
import { useAppSelector } from "@hook/index";
import { selectCurrentUser } from "@redux/slices/userMeSlice";
import dayjs from "dayjs";
import { getExhibitionDate } from "../../../../functions/getExhibitionDate";

export interface Props {
  nft: NFTDetail;
  rate: number;
  loading?: boolean;
  onReload: () => void
}

export default function MypageNFTArt({ nft, rate, onReload }: Props) {
  const {t} = useTranslation();
  const {lang} = useSelectedLanguage()
  const [modalShowSell, setModalShowSell] = useState(false);
  const [modalShowCancel, setModalShowCancel] = useState(false);
  const [modalShowChange, setModalShowChange] = useState(false);
  const [modalShowWithdraw, setModalShowWithdraw] = useState(false);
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
    <div className="marketplace-nftart">
      <div id="marketplace-nftart">

        <div className="marketplace-nftart-content-item">
          <div className="marketplace-nftart-content-item__img-box">
            <p>{nft?.serialId}</p>
            <img className="marketplace-nftart-content-item__img-box--img" src={nft.localImageUri2}
                 alt="GENESIS-Ver2"/>
            <h2 className="ttl">{nft?.name} NFT-ART</h2>
          </div>
          <div className="marketplace-nftart-content-item__buy-box">
            <div className="marketplace-nftart-content-item__buy-box--border">
              {(nft.status === 'LISTING') &&
                <div className="marketplace-nftart-content-item__buy-box--border--text-box">
                  {(nft.status === 'LISTING') &&
                    <p className="marketplace-nftart-content-item__buy-box--border--text-box--busd point_txt">
                      <img className="point_icon" src="/img/frame-icon/icon_marketmoney.png" alt="" loading="lazy"/>
                      {getNumber(nft.sellingPrice)}.<span className="decimal-point">{getDecimalNumber(nft.sellingPrice)}</span>
                    </p>}
                </div>}
              {(nft.status === "OPEN" && nft.isNft && exhibitFlag) &&
              <>
                <div className="marketplace-nftart-content-item__buy-box--border--button NFT-direction-cnt">
                  <button className="NFT-direction-btn" onClick={() => setModalShowSell(true)}>{t('mypageNFTArt.buttonSell')}</button>
                  <button className="NFT-direction-btn"
                          onClick={() => setModalShowWithdraw(true)}>{t('mypageNFTCharacter.buttonWithdraw')}</button>
                </div>
              </>}
              {(nft.status === 'LISTING') && <>
                <div className="marketplace-nftart-content-item__buy-box--border--button NFT-direction-cnt">
                  <button className={`NFT-direction-btn${lang === "en" ? "-en" : ""} ${lang}`} onClick={() => setModalShowCancel(true)}>{t('mypageNFTArt.buttonCancel')}</button>
                  <button className={`NFT-direction-btn${lang === "en" ? "-en" : ""} ${lang}`} onClick={() => setModalShowChange(true)}>{t('mypageNFTArt.buttonChangePrice')}</button>
                </div>
              </>}
              {(!nft.isNft || (nft.status !== "OPEN" && nft.status !== "LISTING") 
                || (nft.status !== "LISTING" && !exhibitFlag)) &&
                <button className="NFT-direction-btn"
                        style={{ background: "linear-gradient(180deg, #888e96 0%, #464c55 100%)" }}>
                  {t("mypageNFTArt.no_exhibited")}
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

        <div className="marketplace-nftart-content">
          <div className="marketplace-nftart-content__status">

            <div className="marketplace-nftart-content__status--text-box">
              <p className="marketplace-nftart-content__status--text-box--title">{t('mypageNFTArt.title')}</p>

              <div className="flex-inner-row">
                <div className="marketplace-nftart-content__status--text-box--max-cnt">
                  <p className="marketplace-nftart-content__status--text-box--max-cnt--first">{t('mypageNFTArt.RARE')}</p>
                  <p className="marketplace-nftart-content__status--text-box--max-cnt--second">{getNFTARTRarity(nft?.details?.art?.rarity).code}</p>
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

    <NFTExhibit initShow={modalShowSell} onClose={() => setModalShowSell(false)}
                item={{nftId: nft.id, serialId: nft.id.toString(), imageUri: nft.localImageUri2}}
                rate={rate}/>

    <NFTExhibitChange initShow={modalShowChange} onClose={() => setModalShowChange(false)}
                      item={{nftId: nft.id, serialId: nft.id.toString(), imageUri: nft.localImageUri2}}
                      rate={rate}/>
    <NFTExhibitCancel initShow={modalShowCancel} onClose={() => setModalShowCancel(false)}
                      item={{
                        sellingPrice: nft.sellingPrice,
                        nftId: nft.id,
                        serialId: nft.id.toString(),
                        imageUri: nft.localImageUri2}}
                      rate={rate}/>
    <NFTWithdraw initShow={modalShowWithdraw}
                 onClose={() => {
                   setModalShowWithdraw(false)
                   onReload()
                 }}
                 item={{nftId: nft.id, serialId: nft?.serialId, imageUri: nft.localImageUri2}}
                 rate={rate}/>
  </>;
}
