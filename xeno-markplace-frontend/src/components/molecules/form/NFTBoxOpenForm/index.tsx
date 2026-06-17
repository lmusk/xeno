import { useTranslation } from "next-export-i18n";
import React, { useEffect, useState } from "react";
import { clearCostOpenNFTBox, getCostOpenNFTBox, openNFTBox, selectCostNFTOpenBox } from "@redux/slices/userNftSlice";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { ICostOpenNFTBox } from "@api/userNFTBoxApi";
import { formatPointAmount, imgPassiveUrl, imgSkillUrl } from "@constants/utils";
import { AxiosError } from "axios";
import { setModalState, setPageLoading } from "@redux/slices/commonSlice";
import { getTokens, selectTokens } from "@redux/slices/tokenSlice";
import { getXENOClass } from "@constants/XENOClass";
import { selectLanguage } from "@redux/slices/authSlice";
import Loading from "@components/organisms/common/Loading";
import { useRouter } from "next/router";
import TokenBuy from "@components/organisms/modal/TokenBuy";
import MediaQuery from "react-responsive";
import { getNFTBoxType, NFTBoxType } from "@constants/NFTBoxType";
import { getNFTType, NFTType } from "@constants/NFTType";
import { getWEAPONRarity } from "../../../../constants/WEAPONRarity";
import { getImgRareNFTBox } from "../../../../constants/utils";
import { getCharmRarity } from "../../../../constants/CHARMRarity";

export interface Props {
  initValue: {
    imageUri: string,
    nftId: number,
    gameUserId?: number,
    userTreasureChestId?: number,
    boxType: number
  };
  onClose?: (type?: "SUCCESS") => void;
}

const NFTBoxOpenForm = ({ initValue, onClose }: Props) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const costOpenNFTBox = useAppSelector(selectCostNFTOpenBox);
  const tokens = useAppSelector(selectTokens);
  const [nftBox, setNFTBox] = useState<any>();
  const [showResult, setShowResult] = useState<boolean>(false);
  const language = useAppSelector(selectLanguage);
  const router = useRouter();
  const [modalIsOpenTokenBuy, setIsOpenTokenBuy] = useState(false);

  useEffect(() => {
    dispatch(getCostOpenNFTBox({
      nftId: initValue.nftId,
      gameUserId: initValue.gameUserId,
      userTreasureChestId: initValue.userTreasureChestId
    }));
    dispatch(getTokens());
    return () => {
      setNFTBox(undefined);
      setShowResult(false);
      dispatch(clearCostOpenNFTBox());
    };
  }, []);

  const submit = () => {
    dispatch(openNFTBox({
      nftId: initValue.nftId,
      gameUserId: initValue.gameUserId,
      userTreasureChestId: initValue.userTreasureChestId,
      error: (err: any) => {
        if (err instanceof AxiosError) {
          err.response?.data.errors.map((msg: { error_code: string }) => {
            dispatch(setModalState({
              type: "error",
              show: true,
              message: t(`errors.${msg.error_code}`)
            }));
          });
        } else {
          dispatch(setModalState({
            type: "error",
            show: true,
            message: err.message
          }));
        }
      },
      success: (data: INftItem) => {
        setNFTBox(data);
      },
      beforeCall: () => {
        dispatch(setPageLoading(true));
      },
      endCall: () => {
        dispatch(setPageLoading(false));
      }
    }));
  };
  const getGXE = () => costOpenNFTBox.data?.find((item: ICostOpenNFTBox) => item.tokenId === 1);
  const getUXE = () => costOpenNFTBox.data?.find((item: ICostOpenNFTBox) => item.tokenId === 2);

  useEffect(() => {
    if (!costOpenNFTBox.loading && costOpenNFTBox.error) {
      onClose?.();
      dispatch(setModalState({
        type: "error",
        show: true,
        message: "errors.INTERNAL_SERVER_ERROR"
      }));
    }
  }, [costOpenNFTBox]);

  useEffect(() => {
    if (nftBox && !showResult) {
      setTimeout(() => {
        setShowResult(true);
      }, 3000);
    }
  }, [nftBox]);

  const isInsufficientBalance = () => {
    const gxeToken = tokens.data?.find(item => item.id === 1);
    const uxeToken = tokens.data?.find(item => item.id === 2);
    // return ((gxeToken?.totalAmount || 0) - (gxeToken?.androidChargeAmount || 0) - (gxeToken?.iosChargeAmount || 0)) < (getGXE()?.price || 0) ||
    //   ((uxeToken?.totalAmount || 0) - (uxeToken?.iosChargeAmount || 0) - (uxeToken?.androidChargeAmount || 0)) < (getUXE()?.price || 0);
    return (gxeToken?.totalAmount || 0) < (getGXE()?.price || 0) ||
      (uxeToken?.totalAmount || 0) < (getUXE()?.price || 0);
  };

  const imageOpenGif = (sp?: boolean) => {
    if (initValue.boxType && getNFTBoxType(initValue.boxType) && getNFTBoxType(initValue.boxType).code === NFTBoxType.CHARM.code) {
      return sp ? "/img/nft-box/sp_charm.gif" : "/img/nft-box/nftbox_charm_pc.gif";
    }
    if (initValue.boxType && getNFTBoxType(initValue.boxType) && getNFTBoxType(initValue.boxType).code === NFTBoxType.WEAPON.code) {
      return sp ? "/img/nft-box/sp_weapon.gif" : "/img/nft-box/nftbox_weapon_pc.gif";
    }
    return sp ? "/img/nft-box/open-nft-box-1c-sp-2.gif" : "/img/nft-box/open-nft-box-1c.gif";
  };

  if (nftBox && !showResult)
    return <div className="modal modal-center opening_board_modal nftbox-open-mov">
      <MediaQuery minWidth={768}>
        <img src={imageOpenGif(false)} />
      </MediaQuery>
      <MediaQuery maxWidth={767}>
        <img src={imageOpenGif(true)} />
      </MediaQuery>
    </div>;

  if (nftBox && showResult) {
    if (getNFTType(nftBox.nftTypeId).code === NFTType.WEAPON.code) return <div className="nftbox-modal">
      <img className="bg-img" src="/img/nft-box/bg_nftbox.png" alt="effect" />
      <div className="nftbox-modal-contents">
        <div className="nftbox-modal-inner mxw_1000">
          <div className="img-wrapper">
            <img className="eff_a" src="/img/nft-box/eff_a.png" alt="" />
            <img className="eff_b" src="/img/nft-box/eff_b.png" alt="" />
            <img className="eff_c" src="/img/nft-box/eff_c.png" alt="" />
            <div className="nft-img">
              <img className="icon_r" src="/img/nft-box/icon_new.png" alt="" />
              <img className="icon_l" src="/img/nft-box/icon_nft.png" alt="" />
              <img src={nftBox.localImageUri2} alt="GENESIS-Ver2" />
            </div>
          </div>
          <div className="nftbox-modal-content">
            <div className="inner">
              <div className="nftbox_open_charm_cnt">
                <h3>{nftBox?.details?.weapon?.[`name${language === "en" ? "En" : "Jp"}`]}</h3>
                <div className="grade_row">
                  <div className="grade_row_item">
                    <div className="grade_row_item_ttl">{t("nftBox.rarely")}</div>
                    <div className="grade_row_item_cnt">{getWEAPONRarity(nftBox?.details?.weapon.rarity).code}</div>
                  </div>
                  <div className="grade_row_item">
                    <div className="grade_row_item_ttl">{t("nftBox.class")}</div>
                    <div className="grade_row_item_cnt">{getXENOClass(nftBox?.details?.weapon.class).code}</div>
                  </div>
                </div>
                <div className="effect_row">
                  <p className="effect_row_ttl">{t("nftBox.skill")}</p>
                  <div className="effect_row_cnt">
                    {nftBox?.details?.weapon?.effects && nftBox?.details?.weapon?.effects.length > 0 && nftBox?.details?.weapon?.effects
                      .map((item: any, index: number) => {
                        return (
                          <div className={`effect_row_cnt_item ${(index + 1) > nftBox?.details?.weapon.rarity && 'locked'}`} key={index}>
                            <img src={getImgRareNFTBox(index)} alt="" />
                            <span>{item && item.length > 0 && item.map((item1: any, index1:any) => {
                              return <>
                                {index1 > 0 && <br/>}{language === "en" ? item1?.descriptionEn : item1?.descriptionJp}
                              </>
                            })}</span>
                            <img src="/img/icon_lock.png" className="lock" alt="" />
                          </div>
                        )
                      })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="dialog-footer">
          <button className="btn negative opening_board_close_btn"
                  onClick={async () => {
                    onClose?.();
                    await router.push(`/profile/inventory/item/${nftBox?.id}`);
                  }}>OK
          </button>
        </div>
      </div>
    </div>;

    if (getNFTType(nftBox.nftTypeId).code === NFTType.CHARM.code) return <div className="nftbox-modal">
      <img className="bg-img" src="/img/nft-box/bg_nftbox.png" alt="effect" />
      <div className="nftbox-modal-contents">
        <div className="nftbox-modal-inner mxw_1000">
          <div className="img-wrapper">
            <img className="eff_a" src="/img/nft-box/eff_a.png" alt="" />
            <img className="eff_b" src="/img/nft-box/eff_b.png" alt="" />
            <img className="eff_c" src="/img/nft-box/eff_c.png" alt="" />
            <div className="nft-img">
              <img className="icon_r" src="/img/nft-box/icon_new.png" alt="" />
              <img className="icon_l" src="/img/nft-box/icon_nft.png" alt="" />
              <img src={nftBox.localImageUri2} alt="GENESIS-Ver2" />
            </div>
          </div>
          <div className="nftbox-modal-content">
            <div className="inner">
              <div className="nftbox_open_charm_cnt">
                <h3>{nftBox?.details?.charm?.[`name${language === "en" ? "En" : "Jp"}`]}</h3>
                <div className="grade_row">
                  <div className="grade_row_item">
                    <div className="grade_row_item_ttl">{t("nftBox.rarely")}</div>
                    <div className="grade_row_item_cnt">{getCharmRarity(nftBox?.details?.charm?.rarity).code}</div>
                  </div>
                  {/*<div className="grade_row_item">*/}
                  {/*  <div className="grade_row_item_ttl">{t("nftBox.class")}</div>*/}
                  {/*  <div className="grade_row_item_cnt">GUARDIAN</div>*/}
                  {/*</div>*/}
                </div>
                <div className="effect_row">
                  <p className="effect_row_ttl">{t("nftBox.skill")}</p>
                  <div className="effect_row_cnt">
                    {nftBox.details.charm.effects && nftBox.details.charm.effects.length > 0 && nftBox.details.charm.effects.map((item: any, index: any) => {
                      return (
                        <div className={`effect_row_cnt_item ${(index + 1) > nftBox?.details?.charm.rarity && 'locked'}`} key={index}>
                          <img src={getImgRareNFTBox(index)} alt=""/>
                            <span>{item?.[`description${language === "en" ? "En" : "Jp"}`]}</span>
                            <img src="/img/icon_lock.png" className="lock" alt=""/>
                        </div>)
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="dialog-footer">
          <button className="btn negative opening_board_close_btn"
                  onClick={async () => {
                    onClose?.();
                    await router.push(`/profile/inventory/item/${nftBox?.id}`);
                  }}>OK
          </button>
        </div>
      </div>
    </div>;
    if (getNFTType(nftBox.nftTypeId).code === NFTType.XENO.code) return (
      <div className="nftbox-modal">
        <img className="bg-img" src="/img/nft-box/bg_nftbox.png" alt="effect" />
        <div className="nftbox-modal-contents">
          <div className="nftbox-modal-inner mxw_1000">
            <div className="img-wrapper">
              <img className="eff_a" src="/img/nft-box/eff_a.png" alt="" />
              <img className="eff_b" src="/img/nft-box/eff_b.png" alt="" />
              <img className="eff_c" src="/img/nft-box/eff_c.png" alt="" />
              <div className="nft-img">
                <img className="icon_r" src="/img/nft-box/icon_new.png" alt="" />
                <img className="icon_l" src="/img/nft-box/icon_nft.png" alt="" />
                <img src={nftBox.localImageUri2} className="nft-img" alt="GENESIS-Ver2" />
              </div>
            </div>
            <div className="nftbox-modal-content">
              <div className="inner modal_texts_icon_wrap">
                <div className="info">
                  <div className={`img-wrapper ${getXENOClass(nftBox?.details.character?.class).iconOpenbox}`}></div>
                  <p>{getXENOClass(nftBox?.details.character?.class).code}</p>
                </div>
                <div className="info">
                  <div className="img-wrapper special_skill">
                    <img src={imgSkillUrl(nftBox?.details.character?.specialSkill?.specialCardId)} alt=""
                         loading="lazy" />
                  </div>
                  <p>{nftBox?.details.character?.specialSkill?.[`name${language === "en" ? "En" : "Jp"}`]}</p>
                </div>
                <div className="info">
                  <div className="img-wrapper">
                    <img src={imgPassiveUrl(nftBox?.details.character?.passiveSkill1?.passiveId)} alt=""
                         loading="lazy" />
                  </div>
                  <p>{nftBox?.details.character?.passiveSkill1?.[`name${language === "en" ? "En" : "Jp"}`]}</p>
                </div>
                <div className="info">
                  <div className="img-wrapper">
                    <img src={imgPassiveUrl(nftBox?.details.character?.passiveSkill2?.passiveId)} alt=""
                         loading="lazy" />
                  </div>
                  <p>{nftBox?.details.character?.passiveSkill2?.[`name${language === "en" ? "En" : "Jp"}`]}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="dialog-footer">
            <button className="btn negative opening_board_close_btn"
                    onClick={async () => {
                      onClose?.();
                      await router.push(`/profile/inventory/item/${nftBox?.id}`);
                    }}>OK
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (costOpenNFTBox.loading) return <Loading />;

  return <div className="dialog m my-page">
    <div className="dialog-header">
      <div className="dialog-title">{t("nftBox.title")}</div>
    </div>
    <div className="dialog-section user-info ">
      <div className="dialog-content">
        <div className="dialog-section">
          <div className="addP-cnt-center">
            <div className="addp-card-box">
              <img className="xeno-plate" src={initValue.imageUri} />
            </div>
            <div className="addP-flex-center">
              <p className={`addp-buy-text width60 ${language}`}>{t("nftBox.uxe_title")}： </p>
              <p className="addp-buy-text">{formatPointAmount(getUXE()?.price || 0)}</p>
            </div>
            <div className="addP-flex-center">
              <p className={`addp-buy-text width60 ${language}`}>{t("nftBox.gxe_title")}： </p>
              <p className="addp-buy-text">{formatPointAmount(getGXE()?.price || 0)}</p>
            </div>
          </div>
          {isInsufficientBalance() && <div className="dialog-section center">
            <p
              className={`alert nft_box_notic not-enough-point ${language}`}>{t("nftBox.alert_balance")}</p>
          </div>}
        </div>
        {isInsufficientBalance() &&
          <div className="dialog-footer">
            <div className="dialog-row center">
              <div className="gxep-uxep__button-cnt" style={{ marginTop: 0, gap: 0 }}>
                <button className="btn negative" onClick={() => onClose?.()}>{t("nftBox.close_btn")}</button>
                <div className="xenop__cnt--buy--button"
                     style={{
                       width: 110,
                       height: 34,
                       margin: 0
                     }}
                     onClick={() => {
                       setIsOpenTokenBuy(true);
                     }}>
                  <img className="xenop__cnt--buy--button--img" src="/img/btn-buy.png" alt="" />
                  <p className="xenop__cnt--buy--button--text">{t("myAssets.buy")}</p>
                  <TokenBuy
                    initValue={modalIsOpenTokenBuy}
                    onClose={() => {
                      setIsOpenTokenBuy(false);
                      onClose?.();
                    }} />
                </div>
              </div>
            </div>
          </div>}
        {!isInsufficientBalance() &&
          <div className="dialog-footer">
            <div className="dialog-row center">
              <button className="btn negative" onClick={() => onClose?.()}>{t("nftBox.close_btn")}</button>
              <button className={["btn", isInsufficientBalance() ? "negative" : ""].join(" ")}
                      onClick={submit}
                      disabled={isInsufficientBalance()}>{t("nftBox.submit_btn")}</button>
            </div>
          </div>}
      </div>
    </div>
  </div>;
};

export default NFTBoxOpenForm;
