import { useTranslation } from "next-export-i18n";
import { SkillCard } from "../../../../api/nftApi";
import React, { useState } from "react";
import NFTExhibit from "../../../organisms/modal/NFTExhibit";
import NFTExhibitChange from "../../../organisms/modal/NFTExhibitChange";
import NFTExhibitCancel from "../../../organisms/modal/NFTExhibitCancel";
import { getXENOClass } from "../../../../constants/XENOClass";
import { getXENOGPassive, getXENORarityFromGPassiveUnit } from "../../../../constants/XENORarity";
import dayjs from "dayjs";
import {
  getDecimalNumber,
  getNumber,
  imgPassiveUrl,
  imgSkillUrl,
  XENONFTHardCodes,
  zeroPad
} from "../../../../constants/utils";
import NFTWithdraw from "@components/organisms/modal/NFTWithdraw";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";
import { checkIsNftLocked } from "../../../../functions/isNftLocked";
import { selectCurrentUser } from "@redux/slices/userMeSlice";
import { getExhibitionDate } from "../../../../functions/getExhibitionDate";

export interface Props {
  nft: any;
  rate: number;
  loading?: boolean;
  onReload: () => void;
}

export default function MypageNFTCharacter({ nft, rate, onReload }: Props) {
  const { t } = useTranslation();
  const language = useAppSelector(selectLanguage);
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

  console.log({language})

  return <>
    <div className="nft_detail_page_wrap marketplace-detail">
      <div id="marketplace-detail">
        <input type="hidden" id="anPageName" name="page" value="market-place-xenoxiang-xi-pc" />
        <div className="marketplace-detail-content-item">
          <div className="marketplace-detail-content-item__img-box">
            <p>{nft?.serialId}</p>
            <img className="marketplace-detail-content-item__img-box--img" src={nft.localImageUri2}
                 alt="GENESIS-Ver2" />
          </div>
          <div className="marketplace-detail-content-item__buy-box">
            <div className={`marketplace-detail-content-item__buy-box--border ${(nft.status === "OPEN" && nft.isNft && !exhibitFlag) && "column"}`}>
              {(nft.status === "LISTING") &&
                <div className="marketplace-detail-content-item__buy-box--border--text-box">
                  <p className="marketplace-detail-content-item__buy-box--border--text-box--busd point_txt">
                    <img className="point_icon" src="/img/frame-icon/icon_marketmoney.png" alt="" loading="lazy" />
                    {getNumber(nft.sellingPrice)}.<span
                    className="decimal-point">{getDecimalNumber(nft.sellingPrice)}</span>
                  </p>
                </div>}
              {(nft.status === "OPEN" && nft.isNft && exhibitFlag) &&
              <>
                <div className="marketplace-detail-content-item__buy-box--border--button NFT-direction-cnt">
                  <button className="NFT-direction-btn"
                          onClick={() => setModalShowSell(true)}>{t("mypageNFTCharacter.buttonSell")}</button>
                  <button className="NFT-direction-btn"
                          onClick={() => setModalShowWithdraw(true)}>{t("mypageNFTCharacter.buttonWithdraw")}</button>
                </div>
              </>}
              {(nft.status === "LISTING") && <>
                <div className="marketplace-detail-content-item__buy-box--border--button NFT-direction-cnt">
                  <button id="modal-open" className={`NFT-direction-btn${language === "en" ? "-en" : ""} ${language}`}
                          onClick={() => setModalShowCancel(true)}>{t("mypageNFTCharacter.buttonCancel")}</button>
                  <button id="modal-open1" className={`NFT-direction-btn${language === "en" ? "-en" : ""} ${language}`}
                          onClick={() => setModalShowChange(true)}>{t("mypageNFTCharacter.buttonChangePrice")}</button>
                </div>
              </>}
              {(!nft.isNft || (nft.status !== "OPEN" && nft.status !== "LISTING") 
                || (nft.status !== "LISTING" && !exhibitFlag)) &&
                <button className="NFT-direction-btn"
                        style={{ background: "linear-gradient(180deg, #888e96 0%, #464c55 100%)" }}>
                  {t("mypageNFTCharacter.no_exhibited")}
                </button>}
              {(nft.status === "OPEN" && nft.isNft && !exhibitFlag) &&
              <p className={`exhabit_time ${language}`}><img src="/img/nft-box/icon_clock.png" alt="" loading="lazy"/>
              {language === 'en'
                ? dayjs(getExhibitionDate(nft.purchasedAt, nft.createdAt, user?.gxePartner)).utc().format('Till MM/DD  HH:mm (UTC)')
                : dayjs(getExhibitionDate(nft.purchasedAt, nft.createdAt, user?.gxePartner)).format('MM/DD HH:mm (JST)迄 ')}
              </p>}
            </div>
          </div>
        </div>
        <div className="marketplace-detail-content">
          <div className="marketplace-detail-content__status">
            <div className="marketplace-detail-content__status--text-box">
              <div className="marketplace-detail-content__status--text-box--title">
                <p>{t("mypageNFTCharacter.status")}</p>
                {!XENONFTHardCodes.includes(nft?.name) && <p className="earan-text">{getXENOGPassive(nft?.details?.character.gPassiveUnit)}</p>}
              </div>
              <div className="marketplace-detail-content__status--text-box--name-box">
                <div className="marketplace-detail-content__status--text-box--name-box--title-cnt">
                  <div
                    className={`marketplace-detail-content__status--text-box--name-box--title-cnt--icon ${getXENOClass(nft?.details?.character.class).icon}`}>
                  </div>
                  <p className="marketplace-detail-content__status--text-box--name-box--title-cnt--title">
                    {getXENOClass(nft?.details?.character.class).code}</p>
                </div>
                <div className="marketplace-detail-content__status--text-box--cnt--first-box">
                  <p
                    className="marketplace-detail-content__status--text-box--cnt--first-box--first">{t("mypageNFTCharacter.lv")}
                  </p>
                  <p
                    className="marketplace-detail-content__status--text-box--cnt--first-box--first-count">
                    {nft.details.character.level}</p>
                </div>
                <div className="marketplace-detail-content__status--text-box--cnt--second-box">
                  <p
                    className="marketplace-detail-content__status--text-box--cnt--second-box--second">{t("mypageNFTCharacter.hp")}
                  </p>
                  <p
                    className="marketplace-detail-content__status--text-box--cnt--second-box--second-count">
                    {nft.details.character.hp}</p>
                </div>
              </div>

              <div className="marketplace-detail-content__status--text-box--cnt">
                {!XENONFTHardCodes.includes(nft?.name) && getXENORarityFromGPassiveUnit(nft?.details?.character.gPassiveUnit, nft?.details?.character.collaboration).id > 1 &&
                  <div className="marketplace-detail-content__status--text-box--name-box--title-cnt">
                    <div
                      className={`marketplace-detail-content__status--text-box--name-box--title-cnt--icon ${getXENORarityFromGPassiveUnit(nft?.details?.character.gPassiveUnit, nft?.details?.character.collaboration).iconDetail}`}>
                    </div>
                    <p className="marketplace-detail-content__status--text-box--name-box--title-cnt--title">
                      {getXENORarityFromGPassiveUnit(nft?.details?.character.gPassiveUnit, nft?.details?.character.collaboration).code}</p>
                  </div>}
                <div className="marketplace-detail-content__status--text-box--cnt--first-box">
                  <p
                    className="marketplace-detail-content__status--text-box--cnt--first-box--first">{t("mypageNFTCharacter.atk")}
                  </p>
                  <p
                    className="marketplace-detail-content__status--text-box--cnt--first-box--first-count">
                    {nft.details.character.attack}</p>
                </div>
                <div className="marketplace-detail-content__status--text-box--cnt--second-box">
                  <p
                    className="marketplace-detail-content__status--text-box--cnt--second-box--second">{t("mypageNFTCharacter.spd")}
                  </p>
                  <p
                    className="marketplace-detail-content__status--text-box--cnt--second-box--second-count">
                    {nft.details.character.speed}</p>
                </div>
              </div>
              <div className="marketplace-detail-content__status--text-box--max-cnt">
                <p className="marketplace-detail-content__status--text-box--max-cnt--first">{t('mypageNFTCharacter.rerolls')}</p>
                <p className="marketplace-detail-content__status--text-box--max-cnt--second">{nft.details.character.passiveRerollCount}</p>
              </div>
              {nft.isNft && <>
                <div className="marketplace-detail-content__status--text-box--max-cnt">
                  <p
                    className="marketplace-detail-content__status--text-box--max-cnt--first">{t("mypageNFTCharacter.earnlv")}</p>
                  <p
                    className="marketplace-detail-content__status--text-box--max-cnt--second">{nft.details.character.earnLevel}({nft.details.character.earn})</p>
                </div>
                <div className="marketplace-detail-content__status--text-box--exp-cnt">
                  <div className="marketplace-detail-content__status--text-box--exp-cnt--gage">
                    <div className="marketplace-detail-content__status--text-box--exp-cnt--gage--back-boal">
                      <div
                        className="marketplace-detail-content__status--text-box--exp-cnt--gage--back-boal--cnt">
                        <div
                          className="marketplace-detail-content__status--text-box--exp-cnt--gage--back-boal--cnt--front-boal">
                        </div>
                      </div>
                    </div>
                    <div className="marketplace-detail-content__status--text-box--exp-cnt--gage--back-line">
                      <div
                        className="marketplace-detail-content__status--text-box--exp-cnt--gage--back-line--cnt">
                        <div
                          style={{ width: `${nft.details.character.tokenLimit - nft.details.character.getToken < 0 ? "100" : ((nft.details.character.tokenLimit - nft.details.character.getToken) / nft.details.character.tokenLimit * 100)}%` }}
                          className="marketplace-detail-content__status--text-box--exp-cnt--gage--back-line--cnt--front-line">
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="marketplace-detail-content__status--text-box--exp-cnt--text">{nft?.details?.character.tokenLimit - nft?.details?.character.getToken}/{nft.details.character.tokenLimit}</div>
                </div>
              </>}
            </div>
          </div>
          {/*
          {nft?.details?.character?.collaboration &&
            <>
              <div className="marketplace-detail-content__series">
                <h2 className="marketplace-detail-content__series--title">{t("mypageNFTCharacter.collaboration")}</h2>
                <p className="marketplace-detail-content__series--text">{nft?.details?.character?.collaboration}</p>
              </div>
            </>
          }*/}
          {/*<div className="marketplace-detail-content__series">*/}
          {/*  <h2 className="marketplace-detail-content__series--title">{t('mypageNFTCharacter.sell')}</h2>*/}
          {/*  <p className="marketplace-detail-content__series--text">マーケットプレイス</p>*/}
          {/*</div>*/}
          <div className="special-skill">
            <h3 className="special-skill-title">{t("mypageNFTCharacter.specialSkill")}</h3>
            <div className="marketplace-detail-content__skills">
              <div className="marketplace-detail-content__skills--text-box">
                <div className="marketplace-detail-content__skills--text-box--title">
                  <div className="marketplace-detail-content__skills--text-box--title--ttl_wrap">
                    <div className="skill_name_level">
                      <p className="special-skill-name"
                         dangerouslySetInnerHTML={{ __html: language === "ja" ? nft.details.character.specialSkill.nameJp : nft.details.character.specialSkill.nameEn }}></p>
                      <h3 className="special-skill-level">Lv. {nft.details.character.specialSkill.specialLevel}</h3>
                    </div>
                    <div className="cost_mark">
                      {t("mypageNFTCharacter.const")}：{nft.details.character.specialSkill.cost === -1 ? t("mypageNFTCharacter.all") : zeroPad(nft.details.character.specialSkill.cost * 100, 3)}
                    </div>
                  </div>
                </div>
                <div className="marketplace-detail-content__skills--text-box--explanation-box">
                  <p
                    dangerouslySetInnerHTML={{ __html: language === "ja" ? nft.details.character.specialSkill.descriptionJp : nft.details.character.specialSkill.descriptionEn }}
                    className={`marketplace-detail-content__skills--text-box--explanation-box--text ${language}`}>
                  </p>
                </div>
              </div>
              <div className="marketplace-detail-content__skills--passive-box has_special_cost_mark">
                <div className="special_cost_mark_wrap">
                  <div className="special_cost_mark_cnt">
                    <img src="/img/specialcost_icon.png" alt="" />
                    <span>{nft.details.character.specialSkill.cost === -1 ? t("mypageNFTCharacter.all") : nft.details.character.specialSkill.cost * 100}</span>
                  </div>
                </div>
                <img className="marketplace-detail-content__skills--passive-box--img"
                     src={imgSkillUrl(nft.details.character.specialSkill.specialCardId)} alt="" />
              </div>
            </div>
          </div>
          <div className="passive-skill">
            <h3 className="passive-skill-title">{t("mypageNFTCharacter.skill1")}
            </h3>
            <div className="marketplace-detail-content__skills">
              <div className="marketplace-detail-content__skills--text-box">
                <div className="marketplace-detail-content__skills--text-box--title">
                  <p className="passive-skill-name"
                     dangerouslySetInnerHTML={{ __html: language === "ja" ? nft.details.character.passiveSkill1.nameJp : nft.details.character.passiveSkill1.nameEn }}></p>
                  <h3 className="passive-skill-level">Lv. {nft.details.character.passiveLevel1}</h3>
                </div>
                <div className="marketplace-detail-content__skills--text-box--explanation-box">
                  <p className={`marketplace-detail-content__skills--text-box--explanation-box--text ${language}`}
                     dangerouslySetInnerHTML={{ __html: language === "ja" ? nft.details.character.passiveSkill1.descriptionJp : nft.details.character.passiveSkill1.descriptionEn }}>
                  </p>
                </div>
              </div>
              <div className="marketplace-detail-content__skills--passive-box square">
                <img className="marketplace-detail-content__skills--passive-box--img"
                     src={imgPassiveUrl(nft.details.character.passiveSkill1.passiveId)} alt="" />
              </div>
            </div>
          </div>
          <div className="passive-skill">
            <h3 className="passive-skill-title">{t("mypageNFTCharacter.skill2")}
            </h3>
            <div className="marketplace-detail-content__skills">
              <div className="marketplace-detail-content__skills--text-box">
                <div className="marketplace-detail-content__skills--text-box--title">
                  <p className="passive-skill-name"
                     dangerouslySetInnerHTML={{ __html: language === "ja" ? nft.details.character.passiveSkill2.nameJp : nft.details.character.passiveSkill2.nameEn }}></p>
                  <h3 className="passive-skill-level">Lv. {nft.details.character.passiveLevel2}</h3>
                </div>
                <div className="marketplace-detail-content__skills--text-box--explanation-box">
                  <p className={`marketplace-detail-content__skills--text-box--explanation-box--text ${language}`}
                     dangerouslySetInnerHTML={{ __html: language === "ja" ? nft.details.character.passiveSkill2.descriptionJp : nft.details.character.passiveSkill2.descriptionEn }}>
                  </p>
                </div>
              </div>
              <div className="marketplace-detail-content__skills--passive-box square">
                <img className="marketplace-detail-content__skills--passive-box--img"
                     src={imgPassiveUrl(nft.details.character.passiveSkill2.passiveId)} alt="" />
              </div>
            </div>
          </div>
          {/* <div className="skill">
            {language === "ja" &&
              <div className="skill-title">
                <h2 className="skill-title-text">使用可能スキルカード<br /><span>※ 表示は初期Lv.の効果</span></h2>
              </div>
            }
            {language === "en" &&
              <div className="skill-title">
                <h2 className="skill-title-text en">Usable skill
                  card<br /><span>※ The effect of initial Lv. is shown.</span></h2>
              </div>
            }
            <div className="skill-inner">

              {nft.details.character.skillCards && nft.details.character.skillCards.length > 0 && nft.details.character.skillCards.map((item: SkillCard, index: any) => {
                return (
                  <div className="skill-name" key={index}>
                    <p className={`skill-name-text ${language}`}>
                      {language === "en" ? item.nameEn : item.nameJp}
                      <span>{t("mypageNFTCharacter.const")}：{item.const === -1 ? t("mypageNFTCharacter.all") : item.const}</span>
                    </p>
                    <div className="skill-detail">
                      <p className={`skill-detail-text ${language}`}
                         dangerouslySetInnerHTML={{ __html: language === "en" ? item.descriptionNameEn : item.descriptionNameJp }}>
                      </p>
                      <div className="skill-detail-icon has_common_skill_icon">
                        <img src={imgSkillUrl(item.skillCardId)} alt="" />
                        <div className="common_skill_icon_wrap">
                          <div className="common_skill_icon_cnt">
                            <img src="/img/cost_icon.png" alt="" />
                            <span>{!item.const ? t("mypageNFTCharacter.all") : item.const}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div> */}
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

    <NFTExhibit initShow={modalShowSell}
                onClose={() => setModalShowSell(false)}
                item={{ nftId: nft.id, serialId: nft?.details?.character?.serialId, imageUri: nft.localImageUri2 }}
                rate={rate} />

    <NFTExhibitChange initShow={modalShowChange}
                      onClose={() => setModalShowChange(false)}
                      item={{
                        nftId: nft.id,
                        serialId: nft.details?.character?.serialId,
                        imageUri: nft.localImageUri2
                      }}
                      rate={rate} />
    <NFTExhibitCancel initShow={modalShowCancel}
                      onClose={() => setModalShowCancel(false)}
                      item={{
                        sellingPrice: nft.sellingPrice,
                        nftId: nft.id,
                        serialId: nft.details?.character?.serialId,
                        imageUri: nft.localImageUri2
                      }}
                      rate={rate} />
  </>
    ;
};
