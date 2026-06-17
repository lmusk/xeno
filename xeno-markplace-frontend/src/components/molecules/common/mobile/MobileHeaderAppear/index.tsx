/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import LocaleSwitcher from "@components/molecules/common/LocaleSwitcher";
import LogoutConfirm from "@components/organisms/common/LogoutConfirm";
import BuyNftboxConfirm from "@components/organisms/modal/BuyNftbox";
import { useRouter } from "next/router";
import { selectAuthToken, selectLanguage, setLanguage } from "@redux/slices/authSlice";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { useTranslation } from "next-export-i18n";
import { NFTType } from "@constants/NFTType";
import { useSessionStorage } from "react-use";
import {
  IMarketNFTArtParams,
  IMarketNFTCharacterParams,
  IMarketNFTCharmParams,
  IMarketNFTWeaponParams
} from "@api/marketNftSearchApi";
import { closeAppModal, openAppModal } from "@redux/slices/modalSlice";
import { setStopBackScroll } from "@redux/slices/commonSlice";
import EntryStep from "@components/organisms/modal/EntryModal";
import { NFTBoxSale } from "@constants/NFTBoxSale";
import { getBoxSaleTerm, getSaleTerm } from "../../../../../functions/isSaleTerm";
import XenoBuy from "@components/organisms/modal/XenoBuy";
import TokenBuy from "@components/organisms/modal/TokenBuy";
import { useLanguageQuery } from "next-export-i18n";

export interface IProps {
}

const MobileHeaderAppear = ({ }: IProps) => {
  const { t } = useTranslation();
  const language = useAppSelector(selectLanguage);
  const [query] = useLanguageQuery();
  const dispatch = useAppDispatch();
  const [modalIsOpenBuyNftbox, setIsOpenBuyNftbox] = useState(false);

  const router = useRouter();
  const { pathname, query: sQuery, asPath } = router;
  const isConnected = !!useAppSelector(selectAuthToken);
  const [_, setXenoParams] = useSessionStorage<IMarketNFTCharacterParams>("market-xeno-params", {
    page: 1,
    pageSize: 10,
    order: "-created_at"
  });
  const [artParams, setArtParams] = useSessionStorage<IMarketNFTArtParams>("market-art-params", {
    page: 1,
    pageSize: 10,
    order: "-created_at"
  });
  const [charmParams, setCharmParams] = useSessionStorage<IMarketNFTCharmParams>("market-charm-params", {
    page: 1,
    pageSize: 10,
    order: "-created_at"
  });
  const [weaponParams, setWeaponParams] = useSessionStorage<IMarketNFTWeaponParams>("market-weapon-params", {
    page: 1,
    pageSize: 10,
    order: "-created_at"
  });
  const [isCategoryTabActive, setIsCategoryTabActive] = useState(false);
  const [isBuyCoinTabActive, setIsBuyCoinTabActive] = useState(false);
  const [modalIsOpenTokenPurchase, setIsOpenTokenPurchase] = useState(false);
  const [modalIsOpenTokenBuy, setIsOpenTokenBuy] = useState(false);
  const [isLanguageTabActive, setIsLanguageTabActive] = useState(false);

  let boxSaleInfo = getBoxSaleTerm()
  let saleTerm = getSaleTerm()

  return (
    <div className="mobile-header-appear">
      <div className="mobile-header-appear-top">
        <img className="logo" src="/img/img1-header-1-2x-2@1x.png" />
        <label htmlFor="menu-open" className="close" onClick={() => {
          dispatch(setStopBackScroll(false))
        }}>
          <img src="/img/icon-ionic-ios-close@1x.png" alt="" />
        </label>
      </div>
      <div className="side-header">
      </div>
      <div className="side-content">
        <label htmlFor="menu-open" className="large-btn btn-ripple " onClick={() => {
          dispatch(setStopBackScroll(false));
          router.push("/")
        }}>
          <div>{t("sideBar.marketTop")}</div>
        </label>
        <label htmlFor="menu-open" className="large-btn btn-ripple "
          onClick={() => {
            dispatch(setStopBackScroll(false));
            isConnected ? router.push("/profile/dashboard") : router.push("/entry")
          }}>
          <div>{t("sideBar.mypage")}</div>
        </label>
        <div className="large-btn selecter large-height">
          <div className={`selecter_header accordionBtn ${isCategoryTabActive && "active"}`} onClick={() => setIsCategoryTabActive(!isCategoryTabActive)}>
            <p>{t("sideBar.nft_category")}</p>
            <img className={`arrow_down ${isCategoryTabActive && "active"}`} src="/img/arow-down.png" alt="" />
          </div>
          <div className={`selecter_option ${isCategoryTabActive && "active"}`}>
            <label htmlFor="menu-open" className="close">
              <div className="row" onClick={() => {
                setXenoParams({
                  page: 1,
                  pageSize: 10,
                  order: "-created_at",
                  rarity: ["1", "21"]
                });
                window.location.href = (`/market`);
              }}>
                <div className="icon">
                  <img src="/img/frame-icon/icon_xeno.png" alt="" />
                </div>
                <div className="text">XENO</div>
              </div>
            </label>
            <label htmlFor="menu-open" className="close">
              <div className="row" onClick={() => {
                setXenoParams({
                  page: 1,
                  pageSize: 10,
                  order: "-created_at",
                  rarity: ["15", "14", "13", "12", "11", "20"]
                });
                window.location.href = (`/market`);
              }}>
                <div className="icon">
                  <img src="/img/frame-icon/icon_genesis.png" alt="" loading="lazy" />
                </div>
                <div className="text">GENESIS</div>
              </div>
            </label>
            <label htmlFor="menu-open" className="close">
              <div className="row" onClick={() => {
                dispatch(setStopBackScroll(false));
                window.location.href = (`/market?type=${NFTType.WEAPON.id}`)
              }}>
                <div className="icon">
                  <img src="/img/frame-icon/icon_wepon.png" alt="" />
                </div>
                <div className="text">WEAPON</div>
              </div>
            </label>
            <label htmlFor="menu-open" className="close">
              <div className="row" onClick={() => {
                dispatch(setStopBackScroll(false));
                window.location.href = (`/market?type=${NFTType.CHARM.id}`)
              }}>
                <div className="icon">
                  <img src="/img/frame-icon/icon_charm.png" alt="" />
                </div>
                <div className="text">CHARM</div>
              </div>
            </label>
            <label htmlFor="menu-open" className="close">
              <div className="row" onClick={() => {
                dispatch(setStopBackScroll(false));
                window.location.href = (`/market?type=${NFTType.NFT_ART.id}`)
              }}>
                <div className="icon">
                  <img src="/img/frame-icon/icon_nftart.png" alt="" />
                </div>
                <div className="text">NFT-ART</div>
              </div>
            </label>
          </div>
        </div>
        <XenoBuy initValue={modalIsOpenTokenPurchase} onClose={() => setIsOpenTokenPurchase(false)} />
        <TokenBuy initValue={modalIsOpenTokenBuy} onClose={() => setIsOpenTokenBuy(false)} />
        <div className="large-btn selecter large-height buycointab">
          <div className={`selecter_header accordionBtn ${isBuyCoinTabActive && "active"}`} onClick={() => setIsBuyCoinTabActive(!isBuyCoinTabActive)}>
            <p>{t("sideBar.buy_coin")}</p>
            <img className={`arrow_down ${isBuyCoinTabActive && "active"}`} src="/img/arow-down.png" alt="" />
          </div>
          <div className={`selecter_option ${isBuyCoinTabActive && "active"}`}>
            <label htmlFor="menu-open" className="close">
              <div className="row" onClick={() => {
                dispatch(setStopBackScroll(false));
                if (isConnected) {
                  setIsOpenTokenPurchase(true);
                } else {
                  dispatch(openAppModal({
                    children: <EntryStep onClose={() => dispatch(closeAppModal())} />,
                    requestOpen: "BuyAction",
                    classWrapper: "login-out"
                  }));
                }
              }}>
                <div className="icon">
                  <img src="/img/frame-icon/icon_marketmoney.png" alt="" />
                </div>
                <div className="text">{t("sideBar.buyMarketMoney")}</div>
              </div>
            </label>
            <label htmlFor="menu-open" className="close">
              <div className="row" onClick={() => {
                dispatch(setStopBackScroll(false));
                if (isConnected) {
                  setIsOpenTokenBuy(true);
                } else {
                  dispatch(openAppModal({
                    children: <EntryStep onClose={() => dispatch(closeAppModal())} />,
                    requestOpen: "BuyAction",
                    classWrapper: "login-out"
                  }));
                }
              }}>
                <div className="icon">
                  <img src="/img/point/gxep.png" alt="" />
                </div>
                <div className="text">{t("sideBar.buy_Gcoin")}</div>
              </div>
            </label>
            <label htmlFor="menu-open" className="close">
              <div className="row" onClick={() => {
                dispatch(setStopBackScroll(false));
                if (isConnected) {
                  setIsOpenTokenBuy(true);
                } else {
                  dispatch(openAppModal({
                    children: <EntryStep onClose={() => dispatch(closeAppModal())} />,
                    requestOpen: "BuyAction",
                    classWrapper: "login-out"
                  }));
                }
              }}>
                <div className="icon">
                  <img src="/img/point/uxep.png" alt="" />
                </div>
                <div className="text">{t("sideBar.buy_Ucoin")}</div>
              </div>
            </label>
          </div>
        </div>

        <div className="large-btn selecter large-height">
          <div className={`selecter_header accordionBtn ${isLanguageTabActive && "active"}`} onClick={() => setIsLanguageTabActive(!isLanguageTabActive)}>
            <p>{query?.lang === "en" ? "Language:English" : query?.lang === "ja" ? "言語：日本語" : "اللغة:العربية"}</p>
            <img className={`arrow_down ${isLanguageTabActive && "active"}`} src="/img/arow-down.png" alt="" />
          </div>
          <div className={`selecter_option ${isLanguageTabActive && "active"}`}>
            <label htmlFor="menu-open" className="close" onClick={() => {
              dispatch(setLanguage('ja'));
              dispatch(setStopBackScroll(false));
              router.push({
                pathname: pathname,
                query: { ...router.query, lang: 'ja' }
              }, asPath, { locale: 'ja' });
            }}>
              <div className="row">
                <div className="text">日本語</div>
              </div>
            </label>
            <label htmlFor="menu-open" className="close" onClick={() => {
              dispatch(setLanguage('en'));
              dispatch(setStopBackScroll(false));
              router.push({
                pathname: pathname,
                query: { ...router.query, lang: 'en' }
              }, asPath, { locale: 'en' });
            }}>
              <div className="row">
                <div className="text">English</div>
              </div>
            </label>
            <label htmlFor="menu-open" className="close" onClick={() => {
              dispatch(setLanguage('ar'));
              dispatch(setStopBackScroll(false));
              router.push({
                pathname: pathname,
                query: { ...router.query, lang: 'ar' }
              }, asPath, { locale: 'ar' });
            }}>
              <div className="row">
                <div className="text">العربية</div>
              </div>
            </label>
          </div>
        </div>
        {/* <LocaleSwitcher /> */}
        <label htmlFor="menu-open" className="large-btn negative ">
          <div className="btn-text">
            {t("sideBar.shop")}<br />
            <span className="btn-sub-text">Coming Soon</span>
          </div>
        </label>
      </div>
      <div className="side-footer">
        <div className="side-footer-innerrow">
          <label htmlFor="menu-open" className="large-btn btn-ripple " onClick={() => {
            dispatch(setStopBackScroll(false));
            router.push("/contact-us")
          }}>
            <div>{t("sideBar.contact_us")}</div>
          </label>
          {!isConnected && <div className="large-btn btn-ripple login" onClick={() => {
            dispatch(setStopBackScroll(false));
            router.push("/login")
          }}>
            <div>{t("sideBar.login")}</div>
          </div>}
          {isConnected && <>
            <label htmlFor="menu-open">
              <div className="large-btn btn-ripple logout"
                onClick={() => {
                  dispatch(setStopBackScroll(true));
                  dispatch(openAppModal({
                    children: <LogoutConfirm
                      onClose={() => { dispatch(setStopBackScroll(false)); dispatch(closeAppModal()) }} />,
                    requestOpen: "MobileHeaderLogout",
                    classWrapper: "login-out"
                  }));
                }}>
                <div>{t("sideBar.logout")}</div>
              </div>
            </label>
          </>}
        </div>
        {boxSaleInfo != null &&
          <div className={`NFT-buyboxbunner ${boxSaleInfo.kinds} ${language === "ja" ? "" : "en"}`} onClick={() => {
            if (isConnected) {
              setIsOpenBuyNftbox(true);
            } else {
              dispatch(openAppModal({
                children: <EntryStep onClose={() => dispatch(closeAppModal())} />,
                requestOpen: "BuyAction",
                classWrapper: "login-out"
              }));
            }
          }}>
            {/* TODO バナーに文字を埋め込んでいるので今はコメントアウト */}
            {/* {language === "ja" && <p className="info">
            <span className="salseStart_ttl">{t("buyNftbox.buynftbox_banner_title")}</span>
            <span className="sale_date">
              {boxSaleInfo.salseDate}
            </span>
          </p>}
          {!(language === "ja") && <p className="info en">
            <span className="salseStart_ttl">{t("buyNftbox.buynftbox_banner_title")}</span>
            <span className={`sale_date ${language === "ja" ? "" : "en"}`}>
              {boxSaleInfo.salseDateEn}
            </span>
          </p>} */}
          </div>}
        {boxSaleInfo != null && <BuyNftboxConfirm initValue={modalIsOpenBuyNftbox} onClose={() => setIsOpenBuyNftbox(false)} />}
        {saleTerm &&
        <div className="side-content">
          <div className="sale-banner" onClick={() => window.location.href = (`/hikaru-second-sale`)}>
            {language === "ja" ? <img src={`/img/frame-icon/banner_hikaru_sale_second.jpg`} alt="" /> : <img src={`/img/frame-icon/banner_hikaru_sale_second_en.jpg`} alt="" />}
          </div>
        </div>}
        <div className="sns-btn-wrapper">
          <div className="btn  btn-ripple sns"
            onClick={() => {
              dispatch(setStopBackScroll(false));
              router.push(language === "ja" ? "https://twitter.com/PROJECTXENO_JP" : "https://twitter.com/PROJECTXENO_GLB")
            }}>
            <img src="/img/frame-icon/icon-twitter.png" alt="" />
          </div>
          <div className="btn  btn-ripple sns" onClick={() => {
            dispatch(setStopBackScroll(false));
            router.push("https://discord.com/invite/G4bk9nhJpG")
          }}>
            <img src="/img/frame-icon/icon-discord.png" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileHeaderAppear;
